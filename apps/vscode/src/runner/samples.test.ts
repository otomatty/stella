import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { cp, mkdir, mkdtemp, readFile, rename, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { canSubmit } from "@stella/shared/tasks/run-result";
import { describe, expect, it } from "vitest";
import {
  CI_TEMPLATE_RUNNER,
  linkTypeScriptTools,
  readEnvironmentFile,
  readTaskFields,
  SAMPLES_DIR,
  TEMPLATE_RUNNERS,
  templateFile,
  templateFiles,
} from "../testing/templates.js";
import { listFiles, matchPatterns } from "./files.js";
import { loadTask, runTask } from "./run-task.js";

/** `apps/vscode/samples/` の見本が、定義として正しく、意図どおりの結果になること。 */
function sample(name: string): string {
  return path.join(SAMPLES_DIR, name);
}

const FIRST_PAGE_FAILURE =
  "<h1> の文字が「今日の学習予定」になっていません (いまは「Web学習を始めました」)";

describe("samples", () => {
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

  it("first-page は定義が正しく、見出しを直す前は要修正になる", async () => {
    const loaded = await loadTask(sample("first-page"));
    expect(loaded.ok).toBe(true);
    if (!loaded.ok) return;
    const result = await runTask({
      root: loaded.root,
      manifest: loaded.manifest,
      manifestSha256: loaded.manifestSha256,
      env: { PATH: "" },
    });
    expect(result.outcome).toBe("failed");
    const failed = result.steps[0]?.tests?.filter((t) => t.status === "failed");
    expect(failed?.map((t) => t.message)).toEqual([FIRST_PAGE_FAILURE]);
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
    });
    expect(result.outcome).toBe("failed");
    expect(result.steps[0]?.tests?.find((t) => t.status === "failed")?.message).toBe(
      FIRST_PAGE_FAILURE,
    );
    // 結果に残るパスは課題フォルダーからの相対パスだけ (受講者の名前やフォルダー名を含めない)。
    expect(result.files.map((f) => f.path)).toEqual(["index.html"]);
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
          manifest: {
            ...loaded.manifest,
            static: { checks: [{ type: "file-exists", path: "src/q01-heading.html" }] },
          },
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
      expect(whole.steps[0]?.tests).toHaveLength(5);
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
    const loaded = await loadTask(sample("env-check"));
    expect(loaded.ok).toBe(true);
  });

  it("テンプレートを用意した runner には、すべて見本がある", async () => {
    const loaded = await Promise.all(TEMPLATE_RUNNERS.map((runner) => loadTask(sample(runner))));
    expect(loaded.map((l) => (l.ok ? l.manifest.runner : l.errors.join("\n")))).toEqual([
      ...TEMPLATE_RUNNERS,
    ]);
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
        // 見本では lint・整形の手順も通す。
        checks: { lint: true, format: true },
      });
      const env = await readEnvironmentFile(fields.environment);
      expect(loaded.manifest.environment).toEqual({
        ...env.requirements,
        id: `${env.id}@${env.version}`,
      });
    });

    it("提出ファイルのほかはテンプレートと同じで、提出ファイルは直す前の状態になっている", async () => {
      const files = await listFiles(sample(runner));
      expect(files).toEqual(await templateFiles(runner));
      const fields = await readTaskFields(runner);
      const submit = matchPatterns(files, fields.submit.files).files;
      const changed: string[] = [];
      for (const file of files) {
        const actual = await readFile(path.join(sample(runner), ...file.split("/")));
        const template = await readFile(templateFile(runner, file));
        if (actual.equals(template)) continue;
        expect(submit, `${file} はテンプレートと同じにしてください`).toContain(file);
        changed.push(file);
      }
      // テンプレートの提出ファイルが「直した後」の形。見本は直す前から始める。
      expect(changed.length).toBeGreaterThan(0);
    });
  });

  describe("ci-deploy (テンプレートから作った見本)", () => {
    const runner = CI_TEMPLATE_RUNNER;
    const execFileAsync = promisify(execFile);

    it("定義が正しく、テンプレートの項目と環境台帳に合う", async () => {
      const loaded = await loadTask(sample(runner));
      if (!loaded.ok) throw new Error(loaded.errors.join("\n"));
      const fields = await readTaskFields(runner);
      expect(loaded.manifest).toMatchObject({
        runner,
        submit: fields.submit,
        protected: fields.protected,
        checks: fields.checks,
        ci: fields.ci,
      });
      const env = await readEnvironmentFile(fields.environment);
      expect(loaded.manifest.environment).toEqual({
        ...env.requirements,
        id: `${env.id}@${env.version}`,
      });
    });

    it("提出ファイルのほかはテンプレートと同じで、ワークフローはテストを待たずに公開する (直す前)", async () => {
      const files = await listFiles(sample(runner));
      expect(files).toEqual(await templateFiles(runner));
      const fields = await readTaskFields(runner);
      const submit = matchPatterns(files, fields.submit.files).files;
      const changed: string[] = [];
      for (const file of files) {
        const actual = await readFile(path.join(sample(runner), ...file.split("/")));
        if (actual.equals(await readFile(templateFile(runner, file)))) continue;
        expect(submit, `${file} はテンプレートと同じにしてください`).toContain(file);
        changed.push(file);
      }
      expect(changed).toEqual([".github/workflows/deploy.yml"]);
      const workflow = await readFile(templateFile(runner, ".github/workflows/deploy.yml"), "utf8");
      const before = await readFile(
        path.join(sample(runner), ".github", "workflows", "deploy.yml"),
        "utf8",
      );
      expect(workflow).toMatch(/^ {4}needs: test$/m);
      expect(before).not.toMatch(/needs: test/);
    });

    it("見本をリポジトリにしてコミットすると、手元の確認が通って提出できる結果になる", async () => {
      const root = path.join(await mkdtemp(path.join(tmpdir(), "stella-sample-")), "公開 の課題");
      await cp(sample(runner), root, { recursive: true });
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
      expect(canSubmit(result)).toBe(true);
      expect(JSON.stringify(result)).not.toContain(root);
    });
  });
});

describe("TypeScript の見本の型検査とテスト", () => {
  const runner = "ts-test";
  const sourceFile = "src/greet.ts";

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

  it("テンプレートと異なるのは修正対象の TypeScript ファイルだけ", async () => {
    const files = await listFiles(sample(runner));
    expect(files).toEqual(await templateFiles(runner));
    const changed = [];
    for (const file of files) {
      const actual = await readFile(path.join(sample(runner), file));
      if (!actual.equals(await readFile(templateFile(runner, file)))) changed.push(file);
    }
    expect(changed).toEqual([sourceFile]);
  });

  async function withSample(
    check: (root: string, runAt: () => ReturnType<typeof runTask>) => Promise<void>,
    subdir = "task",
  ) {
    const base = await mkdtemp(path.join(tmpdir(), "stella-ts-sample-"));
    const root = path.join(base, subdir);
    try {
      await cp(sample(runner), root, { recursive: true });
      const loaded = await loadTask(root);
      if (!loaded.ok) throw new Error(loaded.errors.join("\n"));
      const toolchain = await linkTypeScriptTools(root);
      const manifest = { ...loaded.manifest, checks: { lint: false, format: false } };
      await check(root, () => runTask({ ...loaded, manifest, toolchain }));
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

      await cp(templateFile(runner, sourceFile), path.join(root, sourceFile));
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
        tests: [expect.objectContaining({ file: "tests/greet.test.ts", status: "failed" })],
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
        await cp(templateFile(runner, sourceFile), path.join(root, sourceFile));
        const result = await run();
        expect(result.outcome).toBe("passed");
        expect(canSubmit(result)).toBe(true);
      },
      path.join("山田 太郎", "web-training", "課題 1"),
    );
  }, 20_000);

  it("src の外の Helper.ts は型検査と提出から外れ、src に置くと両方に入る", async () => {
    await withSample(async (root, run) => {
      await cp(templateFile(runner, sourceFile), path.join(root, sourceFile));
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
      expect(inside.files.map(({ path }) => path)).toEqual([sourceFile, "src/helper.ts"]);
    });
  }, 20_000);
});
