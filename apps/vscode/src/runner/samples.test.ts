import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import {
  cp,
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rename,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { problemCheckPath, problemFiles } from "@stella/shared/tasks/problems";
import { canSubmit } from "@stella/shared/tasks/run-result";
import { describe, expect, it } from "vitest";
import {
  CI_TEMPLATE_RUNNER,
  linkTypeScriptTools,
  readEnvironmentFile,
  readTaskFields,
  SAMPLES_DIR,
  TEMPLATE_DIRS,
  TEMPLATE_RUNNERS,
  templateFile,
  templateFiles,
  templateSolution,
} from "../testing/templates.js";
import { listFiles, matchPatterns } from "./files.js";
import { loadTask, runTask } from "./run-task.js";

/** `apps/vscode/samples/` の見本が、定義として正しく、意図どおりの結果になること。 */
function sample(name: string): string {
  return path.join(SAMPLES_DIR, name);
}

const FIRST_PAGE_PROBLEM = "q01-heading";
const FIRST_PAGE_SOURCE = "src/q01-heading.html";
const FIRST_PAGE_FAILURE =
  "<h1> の文字が「今日の学習予定」になっていません (いまは「Web学習を始めました」)";

describe("samples", () => {
  it("見本の雛形・解答・書き方が違う解答を照合し、テストが通れば提出できる", async () => {
    const root = await mkdtemp(path.join(tmpdir(), "stella-sample-style-"));
    try {
      await cp(sample("first-page"), root, { recursive: true });
      const loaded = await loadTask(root);
      if (!loaded.ok) throw new Error(loaded.errors.join("\n"));
      const run = () => runTask({ ...loaded, problem: FIRST_PAGE_PROBLEM });
      const source = path.join(root, FIRST_PAGE_SOURCE);
      const starter = await readFile(source, "utf8");
      const starterResult = await run();
      expect(starterResult.outcome).toBe("failed");
      expect(starterResult.style?.map(({ matched }) => matched)).toEqual([false, true]);
      const answer = starter.replace(
        "<h1>Web学習を始めました</h1>",
        "<main><h1>今日の学習予定</h1></main>",
      );
      await writeFile(source, answer);
      const solved = await run();
      expect(solved.outcome).toBe("passed");
      expect(solved.style?.map(({ matched }) => matched)).toEqual([true, true]);
      await writeFile(source, answer.replaceAll("main", "font"));
      const different = await run();
      expect(canSubmit(different)).toBe(true);
      expect(different.style?.map(({ matched }) => matched)).toEqual([false, false]);
      expect(different.steps.find(({ id }) => id === "style")?.lint).toHaveLength(2);
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it("HTML のフォルダー問題は名前変更とファイル作成をまとめて確認する", async () => {
    const root = await mkdtemp(path.join(tmpdir(), "stella-html-folder-"));
    try {
      await cp(sample("html-folder-problems"), root, { recursive: true });
      const loaded = await loadTask(root);
      if (!loaded.ok) throw new Error(loaded.errors.join("\n"));
      const run = () => runTask({ ...loaded, problem: "q01-plan" });
      const starter = await run();
      expect(starter.outcome).toBe("failed");
      expect(starter.steps[0]?.tests?.find(({ file }) => file?.endsWith("/memo.txt"))?.status).toBe(
        "failed",
      );
      await rename(
        path.join(root, "src/q01-plan/memo.txt"),
        path.join(root, "src/q01-plan/plan.txt"),
      );
      await writeFile(path.join(root, "src/q01-plan/index.html"), "<h1>今日の予定</h1>");
      const solved = await run();
      expect(solved.outcome).toBe("passed");
      expect(solved.files.map(({ path }) => path)).toEqual([
        "src/q01-plan/index.html",
        "src/q01-plan/plan.txt",
      ]);
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it("TypeScript のフォルダー問題は配布テストと受講者のテストを実行する", async () => {
    const root = await mkdtemp(path.join(tmpdir(), "stella-ts-folder-"));
    try {
      await cp(sample("ts-folder-problems"), root, { recursive: true });
      const loaded = await loadTask(root);
      if (!loaded.ok) throw new Error(loaded.errors.join("\n"));
      await mkdir(path.join(root, "node_modules"));
      for (const [name, relative] of [
        ["vitest", "../../../../node_modules/vitest"],
        ["typescript", "../../node_modules/typescript"],
      ]) {
        await symlink(
          fileURLToPath(new URL(relative, import.meta.url)),
          path.join(root, "node_modules", name),
          "junction",
        );
      }
      const fingerprint = createHash("sha256")
        .update(await readFile(path.join(root, "package.json")))
        .update("\0")
        .update(await readFile(path.join(root, "package-lock.json")))
        .update(`\0${process.versions.node.split(".")[0]}`)
        .digest("hex");
      await writeFile(path.join(root, ".stella/deps.json"), JSON.stringify({ fingerprint }));
      // 別の問題の型エラーと、ファイル名に選択中のテスト名を含むテストを実行しない。
      const other = path.join(root, "src/other");
      await mkdir(path.join(other, "tests"), { recursive: true });
      await writeFile(
        path.join(other, "tests/q01-week.test.ts"),
        'const wrong: number = "wrong"; throw wrong;',
      );
      // ネットワークなしで、リポジトリに入っている TypeScript と Vitest の手順を実行する。
      const run = () =>
        runTask({
          ...loaded,
          manifest: { ...loaded.manifest, checks: { ...loaded.manifest.checks, lint: false } },
          problem: "q01-week",
          toolchain: { node: process.execPath, npm: null },
        });
      const starter = await run();
      expect(starter.steps.find(({ id }) => id === "typecheck")?.status).toBe("passed");
      expect(
        starter.steps.find(({ id }) => id === "test")?.tests?.map(({ status }) => status),
      ).toEqual(["failed"]);
      const implementation = path.join(root, "src/q01-week/week.ts");
      await writeFile(
        implementation,
        (await readFile(implementation, "utf8")).replace("daysPerWeek - 1", "daysPerWeek"),
      );
      await writeFile(
        path.join(root, "src/q01-week/other-week.test.ts"),
        [
          'import { expect, test } from "vitest";',
          'import { nextWeek } from "./week";',
          'test("別の日付", () => expect(nextWeek(15)).toBe(22));',
        ].join("\n"),
      );
      const solved = await run();
      expect(solved.outcome, JSON.stringify(solved.steps)).toBe("passed");
      expect(
        solved.steps
          .find(({ id }) => id === "test")
          ?.tests?.map(({ file }) => file)
          .sort(),
      ).toEqual(["src/q01-week/other-week.test.ts", "tests/q01-week.test.ts"]);
      expect(solved.files.map(({ path }) => path)).toEqual([
        "src/q01-week/other-week.test.ts",
        "src/q01-week/plan.ts",
        "src/q01-week/week.ts",
      ]);
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  }, 20_000);

  it("first-page は見出しを直す前は要修正になり、直すと通る", async () => {
    const root = await mkdtemp(path.join(tmpdir(), "stella-first-page-"));
    try {
      await cp(sample("first-page"), root, { recursive: true });
      const loaded = await loadTask(root);
      if (!loaded.ok) throw new Error(loaded.errors.join("\n"));
      const run = () => runTask({ ...loaded, env: { PATH: "" }, problem: FIRST_PAGE_PROBLEM });
      const result = await run();
      expect(result.outcome).toBe("failed");
      const failed = result.steps[0]?.tests?.filter((t) => t.status === "failed");
      expect(failed?.map((t) => t.message)).toEqual([FIRST_PAGE_FAILURE]);
      await cp(templateSolution("static-preview"), root, { recursive: true });
      expect((await run()).outcome).toBe("passed");
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it("first-page は日本語・空白を含む長いパス (260 文字超) に置いても同じ結果になる", async () => {
    const base = await mkdtemp(path.join(tmpdir(), "stella-sample-"));
    const deep = Array.from({ length: 25 }, () => "とても長いフォルダー名");
    const root = path.join(base, "山田 太郎", "web-training", ...deep, "first-page");
    expect(root.length).toBeGreaterThan(260);
    await cp(sample("first-page"), root, { recursive: true });
    const loaded = await loadTask(root);
    expect(loaded.ok).toBe(true);
    if (!loaded.ok) return;
    const result = await runTask({
      root: loaded.root,
      manifest: loaded.manifest,
      manifestSha256: loaded.manifestSha256,
      env: { PATH: "" },
      problem: FIRST_PAGE_PROBLEM,
    });
    expect(result.outcome).toBe("failed");
    expect(result.steps[0]?.tests?.find((t) => t.status === "failed")?.message).toBe(
      FIRST_PAGE_FAILURE,
    );
    // 結果に残るパスは課題フォルダーからの相対パスだけ (受講者の名前やフォルダー名を含めない)。
    expect(result.files.map((f) => f.path)).toEqual([FIRST_PAGE_SOURCE]);
    expect(JSON.stringify(result)).not.toContain("山田");
  });

  it("HTML の問題を個別と全体で確認し、見出しと段落を入れると通る", async () => {
    const root = await mkdtemp(path.join(tmpdir(), "stella-html-problems-"));
    try {
      await cp(sample("html-problems"), root, { recursive: true });
      const loaded = await loadTask(root);
      if (!loaded.ok) throw new Error(loaded.errors.join("\n"));
      const heading = { id: "q01-heading", html: "<h1>はじめてのページ</h1>" };
      const paragraph = { id: "q02-paragraph", html: "<p>HTML を学びます。</p>" };
      const run = (problem?: string) =>
        runTask({
          root,
          manifest: loaded.manifest,
          manifestSha256: loaded.manifestSha256,
          problem,
        });
      for (const { id } of [heading, paragraph]) {
        const result = await run(id);
        expect(result.outcome).toBe("failed");
        expect(result.steps[0]?.tests?.map((test) => test.file)).toEqual([
          `src/${id}.html`,
          `src/${id}.html`,
        ]);
      }
      for (const { id, html } of [heading, paragraph]) {
        const file = path.join(root, `src/${id}.html`);
        await writeFile(
          file,
          (await readFile(file, "utf8")).replace("</body>", `  ${html}\n  </body>`),
        );
        const result = await run(id);
        expect(result.outcome).toBe("passed");
        expect(result.files.map((entry) => entry.path)).toEqual([`src/${id}.html`]);
      }
      const whole = await run();
      expect(whole.outcome).toBe("passed");
      expect(whole.steps[0]?.tests?.map(({ file }) => file)).toEqual([
        "src/q01-heading.html",
        "src/q01-heading.html",
        "src/q02-paragraph.html",
        "src/q02-paragraph.html",
      ]);
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it("JavaScript の見本は各問題の Vitest が落ち、戻り値を直すと通る", async () => {
    const root = await mkdtemp(path.join(tmpdir(), "stella-node-problems-"));
    try {
      await cp(sample("node-problems"), root, { recursive: true });
      const loaded = await loadTask(root);
      if (!loaded.ok) throw new Error(loaded.errors.join("\n"));
      expect(loaded.manifest.runner).toBe("node-test");
      expect(loaded.manifest.problems?.map(({ id }) => id)).toEqual(["q01-add", "q02-double"]);
      const modules = fileURLToPath(new URL("../../../../node_modules/", import.meta.url));
      await symlink(modules, path.join(root, "node_modules"), "junction");
      const vitest = path.join(modules, "vitest", "vitest.mjs");
      const execFileAsync = promisify(execFile);
      for (const [id, before, after] of [
        ["q01-add", "return left - right;", "return left + right;"],
        ["q02-double", "return value;", "return value * 2;"],
      ]) {
        const report = path.join(root, "vitest-report.json");
        const test = () =>
          execFileAsync(
            process.execPath,
            [vitest, "run", `./tests/${id}.test.js`, "--reporter=json", `--outputFile=${report}`],
            { cwd: root },
          );
        const result = async () => JSON.parse(await readFile(report, "utf8"));
        await expect(test()).rejects.toMatchObject({ code: 1 });
        expect(await result()).toMatchObject({ numFailedTests: 1 });
        const file = path.join(root, `src/${id}.js`);
        await writeFile(file, (await readFile(file, "utf8")).replace(before, after));
        await test();
        expect(await result()).toMatchObject({ numPassedTests: 1 });
      }
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  }, 20_000);

  it("env-check は定義が正しい", async () => {
    const loaded = await loadTask(sample("env-diagnose-check-problems"));
    expect(loaded.ok).toBe(true);
  });

  it("テンプレートを用意した runner には、すべて見本がある", async () => {
    const entries = await readdir(SAMPLES_DIR, { withFileTypes: true });
    const runners = new Set();
    for (const entry of entries.filter((entry) => entry.isDirectory())) {
      const loaded = await loadTask(sample(entry.name));
      if (!loaded.ok) throw new Error(loaded.errors.join("\n"));
      expect(loaded.manifest.problems?.length, entry.name).toBeGreaterThan(0);
      for (const problem of loaded.manifest.problems ?? []) {
        const { runner } = loaded.manifest;
        const check = problemCheckPath(problem);
        if (check) {
          expect(problem.statement, entry.name).toBeTruthy();
          expect(await readFile(path.join(loaded.root, check), "utf8")).not.toBe("");
          continue;
        }
        const paths = problemFiles(runner, problem.id, problem.folder);
        if (!paths) throw new Error(`問題のファイル名が不正です: ${entry.name}/${problem.id}`);
        expect(await readFile(path.join(loaded.root, paths.test), "utf8")).not.toBe("");
        if (paths.folder) {
          expect(problem.statement, entry.name).toBeTruthy();
        } else {
          const source = await readFile(path.join(loaded.root, paths.source), "utf8");
          expect(source).toMatch(/^(?:<!doctype html>\s*)?(?:\/\/|<!--)\s*問\d+/i);
        }
      }
      runners.add(loaded.manifest.runner);
    }
    expect(runners).toEqual(new Set(TEMPLATE_DIRS));
  });

  // 依存パッケージを入れて実際に動かす確認は、ネットワークが要るので手で行う (samples/README.md)。
  describe.each(TEMPLATE_RUNNERS)("%s (テンプレートから作った見本)", (runner) => {
    it("定義が正しく、テンプレートの項目と環境台帳に合う", async () => {
      const loaded = await loadTask(sample(runner));
      if (!loaded.ok) throw new Error(loaded.errors.join("\n"));
      const fields = await readTaskFields(runner);
      expect(loaded.manifest).toMatchObject({
        runner,
        submit: fields.submit,
        protected: fields.protected,
        problems: fields.problems,
        // 見本では lint・整形の手順も通す。
        checks: { lint: true, format: true },
      });
      const env = await readEnvironmentFile(fields.environment);
      expect(loaded.manifest.environment).toEqual({
        ...env.requirements,
        id: `${env.id}@${env.version}`,
      });
    });

    it("雛形と配布テストが一致し、解答は提出対象だけを書き換える", async () => {
      const files = await listFiles(sample(runner));
      expect(files).toEqual(await templateFiles(runner));
      const fields = await readTaskFields(runner);
      const submit = matchPatterns(files, fields.submit.files).files;
      for (const file of files) {
        const actual = await readFile(path.join(sample(runner), file));
        expect(actual.equals(await readFile(templateFile(runner, file))), file).toBe(true);
      }
      const solution = await listFiles(templateSolution(runner));
      expect(solution.length).toBeGreaterThan(0);
      for (const file of solution) {
        expect(submit).toContain(file);
        const solved = await readFile(path.join(templateSolution(runner), file));
        expect(solved.equals(await readFile(templateFile(runner, file))), file).toBe(false);
      }
    });
  });

  describe("ci-deploy (テンプレートから作った見本)", () => {
    const runner = CI_TEMPLATE_RUNNER;
    const name = "ci-deploy-check-problems";
    const execFileAsync = promisify(execFile);

    it("定義が正しく、テンプレートの項目と環境台帳に合う", async () => {
      const loaded = await loadTask(sample(name));
      if (!loaded.ok) throw new Error(loaded.errors.join("\n"));
      const fields = await readTaskFields(runner);
      expect(loaded.manifest).toMatchObject({
        runner,
        submit: fields.submit,
        protected: fields.protected,
        problems: fields.problems,
        checks: fields.checks,
      });
      const env = await readEnvironmentFile(fields.environment);
      expect(loaded.manifest.environment).toEqual({
        ...env.requirements,
        id: `${env.id}@${env.version}`,
      });
    });

    it("公開の見本とテンプレートで、テストと配布ファイルが一致する", async () => {
      const files = await listFiles(sample(name));
      expect(files).toEqual(await templateFiles(runner));
      for (const file of files) {
        const actual = await readFile(path.join(sample(name), file));
        expect(actual.equals(await readFile(templateFile(runner, file))), file).toBe(true);
      }
      const workflow = await readFile(templateFile(runner, ".github/workflows/deploy.yml"), "utf8");
      expect(workflow).toMatch(/^ {4}needs: test$/m);
    });

    it("見本をリポジトリにしてコミットすると、手元の確認が通って提出できる結果になる", async () => {
      const root = path.join(await mkdtemp(path.join(tmpdir(), "stella-sample-")), "公開 の課題");
      await cp(sample(name), root, { recursive: true });
      const env = {
        ...process.env,
        GIT_CONFIG_NOSYSTEM: "1",
        GIT_CONFIG_GLOBAL: path.join(tmpdir(), "stella-no-gitconfig"),
        GIT_AUTHOR_NAME: "学習者",
        GIT_AUTHOR_EMAIL: "learner@example.com",
        GIT_COMMITTER_NAME: "学習者",
        GIT_COMMITTER_EMAIL: "learner@example.com",
      };
      const git = (...args: string[]) => execFileAsync("git", args, { cwd: root, env });
      await git("init", "-q");
      await git("add", "-A");
      await git("commit", "-q", "-m", "見本");
      const loaded = await loadTask(root);
      if (!loaded.ok) throw new Error(loaded.errors.join("\n"));
      const ci = {
        runUrl: "https://github.com/yamada/ci-deploy-sample/actions/runs/1",
        deployUrl: "https://yamada.github.io/ci-deploy-sample/",
      };
      const result = await runTask({
        root,
        manifest: loaded.manifest,
        manifestSha256: loaded.manifestSha256,
        ci,
        problem: "q01-publish",
        env,
      });
      expect(result.steps.map((step) => [step.id, step.status])).toEqual([
        ["test", "passed"],
        ["files", "passed"],
      ]);
      expect(result.ci).toEqual({
        ...ci,
        commit: (await git("rev-parse", "HEAD")).stdout.trim(),
      });
      expect(canSubmit(result, true)).toBe(true);
      expect(JSON.stringify(result)).not.toContain(root);
    });
  });
});

describe("TypeScript の見本の型検査とテスト", () => {
  const runner = "ts-test";
  const sourceFile = "src/q01-greet.ts";

  it("見本は環境台帳の Node.js・npm の要件と型付き lint の指定を持つ", async () => {
    const loaded = await loadTask(sample(runner));
    if (!loaded.ok) throw new Error(loaded.errors.join("\n"));
    const fields = await readTaskFields(runner);
    const env = await readEnvironmentFile(fields.environment);
    expect(loaded.manifest).toMatchObject({
      runner,
      toolchain: 2,
      checks: fields.checks,
      environment: { ...env.requirements, id: `${env.id}@${env.version}` },
    });
    expect(loaded.manifest.protected).toEqual(fields.protected);
    expect(loaded.manifest.submit).toEqual(fields.submit);
  });

  it("TypeScript の解答が変更するファイルは修正対象だけ", async () => {
    const files = await listFiles(sample(runner));
    expect(files).toEqual(await templateFiles(runner));
    expect(await listFiles(templateSolution(runner))).toEqual([sourceFile]);
    const solved = await readFile(path.join(templateSolution(runner), sourceFile));
    expect(solved.equals(await readFile(path.join(sample(runner), sourceFile)))).toBe(false);
  });

  async function withSample(
    check: (root: string, runAt: () => ReturnType<typeof runTask>) => Promise<void>,
    subdir = "task",
    problem: string | null = "q01-greet",
  ) {
    const base = await mkdtemp(path.join(tmpdir(), "stella-ts-sample-"));
    const root = path.join(base, subdir);
    try {
      await cp(sample(runner), root, { recursive: true });
      const loaded = await loadTask(root);
      if (!loaded.ok) throw new Error(loaded.errors.join("\n"));
      const toolchain = await linkTypeScriptTools(root);
      const manifest = { ...loaded.manifest, checks: { lint: false, format: false } };
      await check(root, () =>
        runTask({ ...loaded, manifest, toolchain, problem: problem ?? undefined }),
      );
    } finally {
      await rm(base, { recursive: true, force: true });
    }
  }

  it("型とテストを直すと提出できる", async () => {
    await withSample(async (root, run) => {
      const before = await run();
      expect(before.outcome).toBe("failed");
      expect(before.steps.find(({ id }) => id === "typecheck")?.status).toBe("failed");
      const test = before.steps.find(({ id }) => id === "test");
      expect(test?.status).toBe("failed");
      expect(test?.tests).toContainEqual(
        expect.objectContaining({
          name: "greet › 名前を入れたあいさつを返す",
          status: "failed",
          message: expect.stringContaining("こんにちは、山田さん"),
        }),
      );

      await cp(templateSolution(runner), root, { recursive: true });
      const fixed = await run();
      expect(fixed.outcome).toBe("passed");
      expect(canSubmit(fixed)).toBe(true);
    });
  }, 20_000);

  it("構文エラーを型検査の指摘とテストの読み込み失敗で報告する", async () => {
    await withSample(async (root, run) => {
      await writeFile(path.join(root, sourceFile), "export function greet( {");
      const failed = await run();
      expect(failed.outcome).toBe("failed");
      expect(failed.steps.find(({ id }) => id === "typecheck")).toMatchObject({
        status: "failed",
        lint: expect.arrayContaining([
          expect.objectContaining({ file: sourceFile, line: 1, ruleId: "TS1005" }),
        ]),
      });
      expect(failed.steps.find(({ id }) => id === "test")).toMatchObject({
        status: "failed",
        tests: [expect.objectContaining({ file: "tests/q01-greet.test.ts", status: "failed" })],
      });
    });
  }, 20_000);

  it("終わりのない再帰はテストの実行時エラーとして報告する", async () => {
    await withSample(async (root, run) => {
      await writeFile(
        path.join(root, sourceFile),
        "export function greet(name: string): string { return greet(name); }\n",
      );
      const result = await run();
      expect(result.outcome).toBe("failed");
      expect(result.steps.find(({ id }) => id === "typecheck")?.status).toBe("passed");
      expect(result.steps.find(({ id }) => id === "test")).toMatchObject({
        status: "failed",
        tests: expect.arrayContaining([
          expect.objectContaining({
            status: "failed",
            message: expect.stringContaining("Maximum call stack size exceeded"),
          }),
        ]),
      });
    });
  }, 20_000);

  it("日本語と空白を含むパスでも、テンプレートの答えで通る", async () => {
    await withSample(
      async (root, run) => {
        await cp(templateSolution(runner), root, { recursive: true });
        const result = await run();
        expect(result.outcome).toBe("passed");
        expect(canSubmit(result)).toBe(true);
      },
      path.join("山田 太郎", "web-training", "課題 1"),
    );
  }, 20_000);

  it("src の外の Helper.ts は型検査と提出から外れ、src に置くと両方に入る", async () => {
    await withSample(
      async (root, run) => {
        await cp(templateSolution(runner), root, { recursive: true });
        await writeFile(path.join(root, "helper.ts"), "export const value: string = 1;\n");
        const outside = await run();
        expect(outside.steps.find(({ id }) => id === "typecheck")?.status).toBe("passed");
        expect(outside.files.map(({ path }) => path)).toEqual([sourceFile]);

        await rename(path.join(root, "helper.ts"), path.join(root, "src/helper.ts"));
        const inside = await run();
        expect(inside.steps.find(({ id }) => id === "typecheck")).toMatchObject({
          status: "failed",
          lint: [expect.objectContaining({ file: "src/helper.ts", ruleId: "TS2322" })],
        });
        expect(inside.files.map(({ path }) => path)).toEqual(["src/helper.ts", sourceFile]);
      },
      "task",
      null,
    );
  }, 20_000);
});
describe("確認だけの問題の見本", () => {
  const exec = promisify(execFile);
  const ci = {
    runUrl: "https://github.com/yamada/ci-deploy-sample/actions/runs/1",
    deployUrl: "https://yamada.github.io/ci-deploy-sample/",
  };

  it("環境診断は選んだ道具だけを調べる", async () => {
    const loaded = await loadTask(sample("env-diagnose-check-problems"));
    if (!loaded.ok) throw new Error(loaded.errors.join("\n"));
    const run = (problem: string, node: string | null) =>
      runTask({ ...loaded, problem, toolchain: { node, npm: null } });
    const missing = await run("q01-node", null);
    expect(missing.outcome).toBe("failed");
    const node = await run("q01-node", process.execPath);
    expect(node.outcome).toBe("passed");
    expect(node.steps[0]?.tests?.map(({ name }) => name)).toEqual([
      expect.stringMatching(/^Node\.js /),
    ]);
    const git = await run("q02-git", null);
    expect(git.outcome).toBe("passed");
    expect(git.steps[0]?.tests?.map(({ name }) => name)).toEqual([expect.stringMatching(/^Git /)]);
    expect(git.files).toEqual([]);
  });

  it("Git の初期化と名前・メールの設定を問題ごとに確認する", async () => {
    const learning = await mkdtemp(path.join(tmpdir(), "stella-git-problems-"));
    try {
      const root = path.join(learning, "sample", "setup", "git-record-check-problems");
      await mkdir(path.dirname(root), { recursive: true });
      await cp(sample("git-record-check-problems"), root, { recursive: true });
      const loaded = await loadTask(root);
      if (!loaded.ok) throw new Error(loaded.errors.join("\n"));
      const git = (...args: string[]) => exec("git", args, { cwd: learning });
      const run = (problem: string) => runTask({ ...loaded, problem });
      expect((await run("q01-init")).outcome).toBe("failed");
      await git("init", "--template=", "--quiet");
      const initialized = await run("q01-init");
      expect(initialized.outcome).toBe("passed");
      expect(initialized.problemId).toBe("q01-init");
      expect(initialized.files).toEqual([]);
      expect(initialized.steps[0]?.tests).toHaveLength(1);
      expect((await run("q02-identity")).outcome).toBe("failed");
      await git("config", "--local", "user.name", "STELLA Learner");
      await git("config", "--local", "user.email", "learner@example.invalid");
      expect((await run("q02-identity")).outcome).toBe("passed");
      expect((await run("q03-record")).outcome).toBe("failed");
      await writeFile(path.join(root, "notes.txt"), "今日の学習\nGit で変更を記録しました。\n");
      await git("add", "-A");
      await git("-c", "commit.gpgSign=false", "commit", "--quiet", "-m", "学習を記録");
      const recorded = await run("q03-record");
      expect(recorded.outcome).toBe("passed");
      expect(recorded.steps[0]?.tests?.map(({ status }) => status)).toEqual([
        "passed",
        "passed",
        "passed",
        "passed",
      ]);
    } finally {
      await rm(learning, { recursive: true, force: true });
    }
  });

  it("CI は指定のファイルがコミットされると実行と公開先を控える", async () => {
    const root = await mkdtemp(path.join(tmpdir(), "stella-ci-problems-"));
    try {
      await cp(sample("ci-deploy-check-problems"), root, { recursive: true });
      const loaded = await loadTask(root);
      if (!loaded.ok) throw new Error(loaded.errors.join("\n"));
      const git = (...args: string[]) =>
        exec(
          "git",
          [
            "-c",
            "user.name=STELLA Learner",
            "-c",
            "user.email=learner@example.invalid",
            "-c",
            "commit.gpgSign=false",
            ...args,
          ],
          { cwd: root },
        );
      await git("init", "--template=", "--quiet");
      const run = () => runTask({ ...loaded, problem: "q01-publish", ci });
      expect((await run()).outcome).toBe("failed");
      await git("add", "-A");
      await git("commit", "--quiet", "-m", "Publish sample");
      const result = await run();
      expect(result.outcome).toBe("passed");
      expect(result.files).toEqual([]);
      expect(result.ci).toEqual({ ...ci, commit: (await git("rev-parse", "HEAD")).stdout.trim() });
      expect(canSubmit(result, true)).toBe(true);
      const workflow = path.join(root, ".github/workflows/deploy.yml");
      await writeFile(
        workflow,
        (await readFile(workflow, "utf8")).replace("    needs: test\n", ""),
      );
      const changed = await run();
      expect(changed.outcome).toBe("failed");
      expect(changed.steps[0]?.files).toContain(".github/workflows/deploy.yml");
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });
});
