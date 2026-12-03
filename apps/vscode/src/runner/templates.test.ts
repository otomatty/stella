import { execFile } from "node:child_process";
import { cp, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import {
  checkToolVersion,
  formatVersion,
  parseVersion,
  type ToolRequirement,
  type Version,
  validateEnvironmentRequirement,
} from "@stella/shared/tasks/environment";
import {
  isSafeRelativePattern,
  parseTaskManifest,
  readProblemChecks,
} from "@stella/shared/tasks/manifest";
import {
  isCheckProblemRunner,
  problemCheckPath,
  problemFiles,
} from "@stella/shared/tasks/problems";
import { canSubmit } from "@stella/shared/tasks/run-result";
import { RUNNERS } from "@stella/shared/tasks/runners";
import { describe, expect, it } from "vitest";
import { satisfiesRange } from "../testing/semver-range.js";
import {
  CI_TEMPLATE_RUNNER,
  linkTypeScriptTools,
  readEnvironmentFile,
  readJson,
  readTaskFields,
  TEMPLATE_DIRS,
  TEMPLATE_RUNNERS,
  TEMPLATES_DIR,
  templateFile,
  templateFiles,
  templateManifest,
  templateSolution,
} from "../testing/templates.js";
import { matchPatterns } from "./files.js";
import { runTask } from "./run-task.js";
import { requiredPackages } from "./steps.js";

/**
 * 教材の runner ごとの課題テンプレート (`packages/content/templates/runners/<runner>/`) が、
 * 拡張の固定の手順 (steps.ts) と食い違わないこと。
 *
 * テンプレートの中身を実際に npm ci して動かす確認は、ネットワークが要るので手で行う
 * (packages/content/templates/runners/README.md)。ここでは定義と lockfile の形を確かめる。
 */

const REGISTRY = "https://registry.npmjs.org/";
const EXACT_VERSION = /^\d+\.\d+\.\d+$/;

interface PackageJson {
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  scripts?: Record<string, string>;
}

interface LockEntry {
  version?: string;
  resolved?: string;
  integrity?: string;
  link?: boolean;
  optional?: boolean;
  cpu?: string[];
  os?: string[];
  engines?: { node?: string };
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  optionalDependencies?: Record<string, string>;
}

describe("runner ごとの課題テンプレート", () => {
  it("フォルダーの一覧が、テンプレートを用意した runner と一致する", async () => {
    const entries = await readdir(TEMPLATES_DIR, { withFileTypes: true });
    const dirs = entries.filter((e) => e.isDirectory()).map((e) => e.name);
    expect(dirs.sort()).toEqual([...TEMPLATE_DIRS].sort());
  });

  it.each(TEMPLATE_DIRS)("%s の問題 1 問に雛形と確認がそろう", async (runner) => {
    const fields = await readTaskFields(runner);
    const parsed = parseTaskManifest(await templateManifest(runner));
    if (!parsed.ok) throw new Error(parsed.errors.join("\n"));
    expect(parsed.manifest.problems).toHaveLength(1);
    const [problem] = fields.problems;
    const distributed = await templateFiles(runner);
    const protectedFiles = matchPatterns(distributed, fields.protected).files;
    const check = problemCheckPath(problem);
    if (check && isCheckProblemRunner(runner)) {
      expect(problem.statement).toBeTruthy();
      expect(protectedFiles).toContain(check);
      const definition = readProblemChecks(
        runner,
        await readFile(templateFile(runner, check), "utf8"),
        check,
      );
      if (definition.runner === "ci-deploy") expect(protectedFiles).toContain(definition.workflow);
      return;
    }
    const paths = problemFiles(runner, problem.id, problem.folder);
    if (!paths) throw new Error("問題のファイル名が不正です");
    expect(protectedFiles).toContain(paths.test);
    const submit = matchPatterns(distributed, fields.submit.files).files;
    if (problem.folder) {
      expect(problem.statement).toBeTruthy();
      expect(submit.every((file) => file.startsWith(`${paths.source}/`))).toBe(true);
    } else {
      expect(submit).toContain(paths.source);
      const starter = await readFile(templateFile(runner, paths.source), "utf8");
      expect(starter).toMatch(/^(?:\/\/|<!--) 問1 /);
    }
  });

  describe.each(TEMPLATE_RUNNERS)("%s", (runner) => {
    const dir = path.join(TEMPLATES_DIR, runner);

    it("task-fields.json が、課題の定義として正しい", async () => {
      const fields = await readTaskFields(runner);
      expect(fields.runner).toBe(runner);
      const parsed = parseTaskManifest(await templateManifest(runner));
      expect(parsed.ok ? [] : parsed.errors).toEqual([]);
      expect(parsed.ok && parsed.manifest.toolchain).toBe(2);
    });

    it("提出・配布のパターンが、テンプレートのファイルに当たる", async () => {
      const fields = await readTaskFields(runner);
      const files = await templateFiles(runner);
      expect(matchPatterns(files, fields.submit.files).unmatched).toEqual([]);
      expect(matchPatterns(files, fields.protected).unmatched).toEqual([]);
      // 道具の版・設定・テストを書き換えて通したことに、提出時に気づけるようにする。
      const prot = matchPatterns(files, fields.protected).files;
      for (const required of ["package.json", "package-lock.json", ".oxlintrc.json"]) {
        expect(prot).toContain(required);
      }
      if (RUNNERS[runner].plan === "typescript") {
        expect(prot).toContain("tsconfig.json");
        expect(prot).toContain("vitest.config.js");
      }
      expect(prot.some((file) => file.startsWith("tests/"))).toBe(true);
      // 提出ファイルと配布ファイルは重ならない。
      const submit = matchPatterns(files, fields.submit.files).files;
      expect(submit.filter((file) => prot.includes(file))).toEqual([]);
    });

    it("配布できるファイル名だけで、依存パッケージや拡張の作業フォルダーを含まない", async () => {
      for (const file of await templateFiles(runner)) {
        expect(isSafeRelativePattern(file), file).toBe(true);
        // macOS の濁点の正規化 (NFD) で提出の glob と食い違わないよう、ASCII に限る。
        expect(/^[\x20-\x7e]+$/.test(file), file).toBe(true);
        expect(
          file.split("/").some((s) => ["node_modules", ".stella", "private"].includes(s)),
        ).toBe(false);
      }
    });

    it("手順が使う道具を、固定の版で持つ", async () => {
      const pkg = await readJson<PackageJson>(path.join(dir, "starter", "package.json"));
      const deps = { ...pkg.dependencies, ...pkg.devDependencies };
      for (const [name, version] of Object.entries(deps)) {
        expect(version, name).toMatch(EXACT_VERSION);
      }
      // lint・整形をする課題にも使えるよう、両方をした場合に要る道具を確かめる。
      const manifest = parseTaskManifest(
        await templateManifest(runner, { checks: { lint: true, format: true } }),
      );
      if (!manifest.ok) throw new Error(manifest.errors.join("\n"));
      expect(Object.keys(deps)).toEqual(
        expect.arrayContaining(requiredPackages(manifest.manifest)),
      );
      expect(deps).toMatchObject({ oxlint: "1.93.0" });
      expect(deps).not.toHaveProperty("bun");
      const typeAware = RUNNERS[runner].plan === "typescript";
      if (typeAware) {
        expect(deps).toMatchObject({ typescript: "7.0.2", "oxlint-tsgolint": "7.0.2007" });
      }
      expect(pkg.scripts).toMatchObject({
        lint: typeAware ? "oxlint --type-aware" : "oxlint",
      });
      expect(pkg.scripts).not.toHaveProperty("format");
    });

    it("学習フォルダーの入れ子でも oxlint の設定を読めるようにする", async () => {
      const config = await readJson<unknown>(templateFile(runner, ".oxlintrc.json"));
      expect(config).not.toHaveProperty("options");
    });

    it("手順に合う設定ファイルがあり、結果の出力形式を決めていない", async () => {
      const files = await templateFiles(runner);
      const plan = RUNNERS[runner].plan;
      const configs =
        plan === "vitest" || plan === "typescript"
          ? files.filter((f) => f === "vitest.config.js" || f === "vite.config.js")
          : files.filter((f) => f === "playwright.config.js");
      expect(configs).toHaveLength(1);
      const config = await readFile(templateFile(runner, configs[0] as string), "utf8");
      if (plan === "vitest" || plan === "typescript") expect(config).toContain("test:");
      // 出力形式と出力先は拡張が引数で決める。設定で上書きすると結果を読めなくなる。
      expect(config).not.toMatch(/reporters?\s*:|outputFile|outputDir\s*:/);
    });

    it("lockfile が package.json と一致し、公開レジストリの固定の版だけを指す", async () => {
      const pkg = await readJson<PackageJson>(path.join(dir, "starter", "package.json"));
      const lock = await readJson<{ lockfileVersion: number; packages: Record<string, LockEntry> }>(
        path.join(dir, "starter", "package-lock.json"),
      );
      expect(lock.lockfileVersion).toBe(3);
      const rootEntry = lock.packages[""] ?? {};
      expect(rootEntry.dependencies ?? {}).toEqual(pkg.dependencies ?? {});
      expect(rootEntry.devDependencies ?? {}).toEqual(pkg.devDependencies ?? {});
      for (const [key, entry] of Object.entries(lock.packages)) {
        if (key === "") continue;
        expect(entry.link, key).toBeUndefined();
        expect(entry.resolved?.startsWith(REGISTRY), key).toBe(true);
        expect(entry.integrity?.startsWith("sha512-"), key).toBe(true);
      }
      // 入れた版が package.json の版と同じ (lockfile を作り直し忘れていない)。
      for (const [name, version] of Object.entries({
        ...pkg.dependencies,
        ...pkg.devDependencies,
      })) {
        expect(lock.packages[`node_modules/${name}`]?.version, name).toBe(version);
      }
    });

    it("lockfile に、ほかの OS 用の任意の依存 (Windows・macOS のネイティブ部品) もそろっている", async () => {
      const lock = await readJson<{ packages: Record<string, LockEntry> }>(
        path.join(dir, "starter", "package-lock.json"),
      );
      const keys = new Set(Object.keys(lock.packages));
      const missing: string[] = [];
      for (const [key, entry] of Object.entries(lock.packages)) {
        for (const name of Object.keys(entry.optionalDependencies ?? {})) {
          // npm と同じく、自分の node_modules から上へたどって探す。
          const segments = key.split("/node_modules/");
          let found = false;
          for (let i = segments.length; i >= 0 && !found; i--) {
            const base = segments.slice(0, i).join("/node_modules/");
            found = keys.has(base ? `${base}/node_modules/${name}` : `node_modules/${name}`);
          }
          if (!found) missing.push(`${key} → ${name}`);
        }
      }
      expect(missing).toEqual([]);
    });

    it("整形の設定が Windows の改行 (CRLF) を受け入れ、lockfile と課題の定義を整形しない", async () => {
      const prettierrc = await readJson<{ endOfLine?: string }>(
        path.join(dir, "starter", ".prettierrc.json"),
      );
      expect(prettierrc.endOfLine).toBe("auto");
      const ignore = (await readFile(path.join(dir, "starter", ".prettierignore"), "utf8")).split(
        /\r?\n/,
      );
      expect(ignore).toEqual(expect.arrayContaining(["package-lock.json", ".stella/"]));
    });

    it("環境台帳が、テンプレートの道具の版と Node.js・npm の要件を記録している", async () => {
      const fields = await readTaskFields(runner);
      const env = await readEnvironmentFile(fields.environment);
      expect(env.id).toBe(fields.environment);
      expect(env.runner).toBe(runner);
      expect(env.template).toBe(`templates/runners/${runner}`);
      expect(validateEnvironmentRequirement(env.requirements, env.id)).toEqual([]);
      expect(env.requirements).toHaveProperty("node.min");
      const pkg = await readJson<PackageJson>(path.join(dir, "starter", "package.json"));
      expect(env.libraries).toEqual({ ...pkg.dependencies, ...pkg.devDependencies });
    });

    it("環境台帳の Node.js の要件が通す版は、lockfile のどの依存の engines も満たす", async () => {
      const env = await readEnvironmentFile((await readTaskFields(runner)).environment);
      const node = env.requirements.node as ToolRequirement;
      const lock = await readJson<{ packages: Record<string, LockEntry> }>(
        path.join(dir, "starter", "package-lock.json"),
      );
      // 他の OS 向けの任意の依存も含める。Bun の配布がない 32 ビット Windows 用の部品は除く。
      const ranges = Object.entries(lock.packages).flatMap(([key, entry]) => {
        const windows32 =
          entry.optional && entry.os?.join() === "win32" && entry.cpu?.join() === "ia32";
        return entry.engines?.node && !windows32 ? [[key, entry.engines.node] as const] : [];
      });
      // 各 major の最初と最後の版、よく境目になる minor、要件の min ちょうどを試す。
      const probes: Version[] = [];
      for (let major = 16; major <= 30; major++) {
        probes.push([major, 0, 0], [major, 12, 0], [major, 13, 0], [major, 999, 999]);
      }
      const min = node.min ? parseVersion(node.min) : null;
      if (min) probes.push(min);
      const accepted = probes.filter((v) => checkToolVersion(`v${formatVersion(v)}`, node).ok);
      expect(accepted.length).toBeGreaterThan(0);
      const problems = accepted.flatMap((v) =>
        ranges
          .filter(([, range]) => !satisfiesRange(v, range))
          .map(([key, range]) => `Node.js ${formatVersion(v)}: ${key} は ${range}`),
      );
      expect(problems).toEqual([]);
    });

    it("Node.js は 22.13 以上の 22 系と 24 系だけを通す (23 などの奇数版は通さない)", async () => {
      const env = await readEnvironmentFile((await readTaskFields(runner)).environment);
      const node = env.requirements.node as ToolRequirement;
      for (const version of ["v22.13.0", "v22.22.0", "v24.0.0", "v24.11.1"]) {
        expect(checkToolVersion(version, node).ok, version).toBe(true);
      }
      for (const version of ["v20.19.0", "v22.12.0", "v23.0.0", "v23.11.0", "v25.0.0", "v26.0.0"]) {
        expect(checkToolVersion(version, node).ok, version).toBe(false);
      }
    });
  });
});

describe("CI と公開のテンプレート (ci-deploy)", () => {
  const runner = CI_TEMPLATE_RUNNER;
  const execFileAsync = promisify(execFile);

  it("task-fields.json が課題の定義として正しく、ワークフローと公開するファイルを保護する", async () => {
    const fields = await readTaskFields(runner);
    expect(fields.runner).toBe(runner);
    const parsed = parseTaskManifest(await templateManifest(runner));
    expect(parsed.ok ? [] : parsed.errors).toEqual([]);
    const files = await templateFiles(runner);
    expect(matchPatterns(files, fields.submit.files).unmatched).toEqual([]);
    expect(matchPatterns(files, fields.protected).unmatched).toEqual([]);
    const submit = matchPatterns(files, fields.submit.files).files;
    const prot = matchPatterns(files, fields.protected).files;
    expect(submit).toEqual([]);
    expect(prot).toEqual(
      expect.arrayContaining([
        "package.json",
        "tests/summary.test.js",
        "tests/q01-publish.checks.json",
        ".github/workflows/deploy.yml",
        "site/index.html",
      ]),
    );
    expect(submit.filter((file) => prot.includes(file))).toEqual([]);
    expect(fields.checks).toEqual({ lint: false, format: false });
  });

  it("配布できるファイル名だけで、依存パッケージや拡張の作業フォルダーを含まない", async () => {
    for (const file of await templateFiles(runner)) {
      expect(isSafeRelativePattern(file), file).toBe(true);
      expect(/^[\x20-\x7e]+$/.test(file), file).toBe(true);
      expect(file.split("/").some((s) => ["node_modules", ".stella", "private"].includes(s))).toBe(
        false,
      );
    }
  });

  it("依存パッケージを持たず、npm test は Node.js のテストランナーを使う (CI に lockfile が要らない)", async () => {
    const pkg = await readJson<PackageJson>(templateFile(runner, "package.json"));
    expect(pkg.dependencies ?? {}).toEqual({});
    expect(pkg.devDependencies ?? {}).toEqual({});
    expect(pkg.scripts?.test).toBe('node --test "tests/**/*.test.js"');
    const ignore = (await readFile(templateFile(runner, ".gitignore"), "utf8")).split(/\r?\n/);
    expect(ignore).toContain("node_modules/");
  });

  it("ワークフローは、テストが通ってから公開し、権限を絞り、外部の action をコミットで固定する", async () => {
    const yaml = await readFile(templateFile(runner, ".github/workflows/deploy.yml"), "utf8");
    const env = await readEnvironmentFile((await readTaskFields(runner)).environment);
    const actions = env.ci?.actions ?? {};
    const uses = [...yaml.matchAll(/uses: ([\w./-]+)@(\S+)(?: # (\S+))?/g)];
    expect(uses.length).toBeGreaterThan(0);
    for (const [, action, ref, version] of uses) {
      // タグは付け替えられるので、コミットで固定し、版はコメントと環境台帳に残す。
      expect(ref, action).toMatch(/^[0-9a-f]{40}$/);
      expect(version, action).toBe(actions[action as string]);
    }
    expect(new Set(uses.map((u) => u[1]))).toEqual(new Set(Object.keys(actions)));
    expect(yaml).toMatch(/^on:\n {2}push:\n {4}branches: \[main\]$/m);
    expect(yaml).toMatch(/^permissions:\n {2}contents: read$/m);
    expect(yaml).toMatch(/^ {2}deploy:\n(?: {4}#.*\n)? {4}needs: test$/m);
    expect(yaml).toMatch(/^ {6}pages: write$/m);
    expect(yaml).toMatch(/^ {6}id-token: write$/m);
    // チェックアウトした認証情報を後のステップに残さない。
    const checkouts = uses.filter((u) => u[1] === "actions/checkout").length;
    expect(yaml.match(/persist-credentials: false/g)?.length).toBe(checkouts);
    expect(yaml).toContain(`node-version: ${env.ci?.node}`);
    expect(yaml).toContain(`runs-on: ${env.ci?.runsOn}`);
    expect(yaml).toContain("- run: npm test");
    expect(yaml).toMatch(/^ {10}path: site$/m);
  });

  it("テンプレートのテストが、直した後の実装で通る (node --test)", async () => {
    const dir = await mkdtemp(path.join(tmpdir(), "stella-ci-template-"));
    await cp(path.join(TEMPLATES_DIR, runner, "starter"), dir, { recursive: true });
    await cp(path.join(TEMPLATES_DIR, runner, "tests"), path.join(dir, "tests"), {
      recursive: true,
    });
    // Node の版で既定の出力が変わる (新しい版はパイプ先でも spec) ので、TAP を明示する。
    const { stdout } = await execFileAsync(
      "node",
      ["--test", "--test-reporter=tap", "tests/**/*.test.js"],
      { cwd: dir },
    );
    expect(stdout).toMatch(/# pass 3/);
    expect(stdout).toMatch(/# fail 0/);
  });

  it("環境台帳が、手元の Node.js・Git の要件と CI の版を記録している", async () => {
    const fields = await readTaskFields(runner);
    const env = await readEnvironmentFile(fields.environment);
    expect(env).toMatchObject({
      id: fields.environment,
      runner,
      template: `templates/runners/${runner}`,
      libraries: {},
    });
    expect(validateEnvironmentRequirement(env.requirements, env.id)).toEqual([]);
    expect(env.requirements).toHaveProperty("git.min");
    expect(env.requirements).toHaveProperty("node.min");
  });
});

describe("TypeScript テンプレートの型検査と配布設定", () => {
  const runner = "ts-test";

  it("runner と開発環境を配布用の定義に写せる", async () => {
    const fields = await readTaskFields(runner);
    expect(fields.runner).toBe(runner);
    const parsed = parseTaskManifest(await templateManifest(runner));
    expect(parsed).toMatchObject({
      ok: true,
      manifest: { runner, environment: { id: `${fields.environment}@1` } },
    });
  });

  it("提出対象から型設定と配布テストを除く", async () => {
    const fields = await readTaskFields(runner);
    const files = await templateFiles(runner);
    const prot = matchPatterns(files, fields.protected);
    const submit = matchPatterns(files, fields.submit.files);
    expect(prot.unmatched).toEqual([]);
    expect(submit.unmatched).toEqual([]);
    expect(prot.files).toEqual(
      expect.arrayContaining([
        "tsconfig.json",
        "vitest.config.js",
        "package-lock.json",
        "tests/q01-greet.test.ts",
      ]),
    );
    expect(submit.files).toEqual(["src/q01-greet.ts"]);
    expect(submit.files.filter((file) => prot.files.includes(file))).toEqual([]);
  });

  it("印字できる ASCII のソースと設定だけを配り、生成物を含まない", async () => {
    const files = await templateFiles(runner);
    expect(files).toContain("src/q01-greet.ts");
    for (const file of files) {
      expect(isSafeRelativePattern(file), file).toBe(true);
      expect(file, file).toMatch(/^[\x20-\x7e]+$/);
      expect(file, file).not.toMatch(
        /(?:^|\/)(?:dist|\.stella|private|node_modules)(?:\/|$)|\.tsbuildinfo$/,
      );
    }
  });

  it("型検査の範囲は src と tests で、使う道具の版が環境台帳と一致する", async () => {
    const fields = await readTaskFields(runner);
    const env = await readEnvironmentFile(fields.environment);
    const pkg = await readJson<PackageJson>(templateFile(runner, "package.json"));
    expect(pkg.devDependencies).toEqual(env.libraries);
    for (const version of Object.values(env.libraries)) expect(version).toMatch(EXACT_VERSION);
    expect(pkg.scripts?.typecheck).toBe("tsc --noEmit -p tsconfig.json");
    const tsconfig = await readJson(templateFile(runner, "tsconfig.json"));
    expect(tsconfig).toMatchObject({
      compilerOptions: { strict: true, noEmit: true },
      include: ["src/**/*.ts", "tests/**/*.ts"],
    });
    expect(fields.submit.files).toEqual(["src/**/*.ts"]);
  });

  it("lockfile は型検査とテストの道具の版と取得元を固定する", async () => {
    const env = await readEnvironmentFile((await readTaskFields(runner)).environment);
    const lock = await readJson<{ packages: Record<string, LockEntry> }>(
      templateFile(runner, "package-lock.json"),
    );
    expect(lock.packages[""].devDependencies).toEqual(env.libraries);
    for (const [name, version] of Object.entries(env.libraries)) {
      expect(lock.packages[`node_modules/${name}`]).toMatchObject({
        version,
        resolved: expect.stringMatching(/^https:\/\/registry\.npmjs\.org\//),
        integrity: expect.stringMatching(/^sha512-/),
      });
    }
  });

  it("テンプレートは JS や型宣言ファイルを出力しない", async () => {
    const config = await readJson<{ compilerOptions: Record<string, unknown> }>(
      templateFile(runner, "tsconfig.json"),
    );
    expect(config.compilerOptions.noEmit).toBe(true);
    expect(config.compilerOptions).not.toHaveProperty("outDir");
    expect(config.compilerOptions.incremental).toBeUndefined();
  });

  async function withTemplate(check: (root: string) => Promise<void>) {
    const root = await mkdtemp(path.join(tmpdir(), "stella-ts-template-"));
    try {
      await cp(path.join(TEMPLATES_DIR, runner, "starter"), root, { recursive: true });
      await cp(path.join(TEMPLATES_DIR, runner, "tests"), path.join(root, "tests"), {
        recursive: true,
      });
      await check(root);
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  }

  async function fixture(root: string, overrides?: Record<string, unknown>) {
    const parsed = parseTaskManifest(await templateManifest(runner, overrides));
    if (!parsed.ok) throw new Error(parsed.errors.join("\n"));
    const toolchain = await linkTypeScriptTools(root);
    const manifest = { ...parsed.manifest, checks: { lint: false, format: false } };
    return (problem?: string) =>
      runTask({ root, manifest, manifestSha256: "", toolchain, problem });
  }

  it("テンプレートの型検査とテストが通り、2 回目は依存の準備を省略する", async () => {
    await withTemplate(async (root) => {
      const run = await fixture(root);
      const initial = await run("q01-greet");
      expect(initial.outcome).toBe("failed");
      expect(initial.steps[0]).toMatchObject({ id: "deps", status: "passed" });
      await cp(templateSolution(runner), root, { recursive: true });
      const first = await run("q01-greet");
      expect(first.steps.map(({ id, status }) => [id, status])).toEqual([
        ["deps", "skipped"],
        ["typecheck", "passed"],
        ["test", "passed"],
        ["files", "passed"],
      ]);
      expect(
        first.steps.find(({ id }) => id === "test")?.tests?.map(({ status }) => status),
      ).toEqual(["passed", "passed"]);
      expect(canSubmit(first)).toBe(true);
      const second = await run("q01-greet");
      expect(second.steps[0]).toMatchObject({
        id: "deps",
        status: "skipped",
        summary: "準備済みです",
      });
      expect(canSubmit(second)).toBe(true);
    });
  }, 20_000);

  it("壊れた別の問題があっても、選んだ問題の型検査とテストは通る", async () => {
    await withTemplate(async (root) => {
      await cp(templateSolution(runner), root, { recursive: true });
      await writeFile(path.join(root, "src", "a.ts"), 'export const broken: number = "wrong";');
      await writeFile(
        path.join(root, "src", "b.ts"),
        "export const double = (n: number) => n * 2;",
      );
      await writeFile(
        path.join(root, "tests", "b.test.ts"),
        [
          'import { expect, test } from "vitest";',
          'import { double } from "../src/b";',
          'test("double", () => expect(double(2)).toBe(4));',
        ].join("\n"),
      );
      const run = await fixture(root, {
        problems: [
          { id: "a", title: "壊れている" },
          { id: "b", title: "通る" },
        ],
      });
      const whole = await run();
      expect(whole.steps.find(({ id }) => id === "typecheck")?.status).toBe("failed");
      expect(whole).not.toHaveProperty("problemId");
      const selected = await run("b");
      expect(selected.problemId).toBe("b");
      expect(
        selected.steps
          .filter(({ id }) => id === "typecheck" || id === "test")
          .map(({ id, status }) => [id, status]),
      ).toEqual([
        ["typecheck", "passed"],
        ["test", "passed"],
      ]);
      expect(selected.files.map(({ path }) => path)).toEqual(["src/b.ts"]);
      expect(selected.protected.map(({ path }) => path)).toEqual(
        expect.arrayContaining(["tests/b.test.ts", "tests/q01-greet.test.ts"]),
      );
    });
  }, 20_000);
});
