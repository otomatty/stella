import { execFile } from "node:child_process";
import { cp, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { DOTNET_OUTPUT_DIR, DOTNET_PROTECTED_FILES } from "@stella/shared/tasks/dotnet";
import {
  checkToolVersion,
  formatVersion,
  parseVersion,
  type ToolRequirement,
  type Version,
  validateEnvironmentRequirement,
} from "@stella/shared/tasks/environment";
import { isSafeRelativePattern, parseTaskManifest } from "@stella/shared/tasks/manifest";
import { canSubmit } from "@stella/shared/tasks/run-result";
import { RUNNERS } from "@stella/shared/tasks/runners";
import { describe, expect, it } from "vitest";
import { liveDotnet } from "../testing/dotnet.js";
import { satisfiesRange } from "../testing/semver-range.js";
import {
  CI_TEMPLATE_RUNNER,
  DOTNET_TEMPLATE_RUNNER,
  readEnvironmentFile,
  readJson,
  readTaskFields,
  TEMPLATE_DIRS,
  TEMPLATE_RUNNERS,
  TEMPLATES_DIR,
  templateFile,
  templateFiles,
  templateManifest,
} from "../testing/templates.js";
import { matchPatterns } from "./files.js";
import { loadTask, runTask } from "./run-task.js";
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

  it("task-fields.json が課題の定義として正しく、ワークフローと公開するファイルを提出にする", async () => {
    const fields = await readTaskFields(runner);
    expect(fields.runner).toBe(runner);
    const parsed = parseTaskManifest(await templateManifest(runner));
    expect(parsed.ok ? [] : parsed.errors).toEqual([]);
    const files = await templateFiles(runner);
    expect(matchPatterns(files, fields.submit.files).unmatched).toEqual([]);
    expect(matchPatterns(files, fields.protected).unmatched).toEqual([]);
    const submit = matchPatterns(files, fields.submit.files).files;
    const prot = matchPatterns(files, fields.protected).files;
    // ワークフローはレビューで読むので提出、テストと package.json は改変に気づけるよう配布で守る。
    expect(fields.ci?.workflow).toBe(".github/workflows/deploy.yml");
    expect(submit).toContain(fields.ci?.workflow);
    expect(prot).toEqual(expect.arrayContaining(["package.json", "tests/summary.test.js"]));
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

interface NuGetLockEntry {
  type?: string;
  requested?: string;
  resolved?: string;
  contentHash?: string;
}

const live = await liveDotnet();

describe("C# のテンプレート (dotnet-test)", () => {
  const runner = DOTNET_TEMPLATE_RUNNER;

  it("task-fields.json の runner が dotnet-test で、課題の定義として通る", async () => {
    const fields = await readTaskFields(runner);
    expect(fields.runner).toBe("dotnet-test");
    const parsed = parseTaskManifest(await templateManifest(runner));
    expect(parsed.ok ? [] : parsed.errors).toEqual([]);
  });

  it("提出・配布のパターンがテンプレートのファイルに当たり、提出ファイルは配布と重ならない", async () => {
    const fields = await readTaskFields(runner);
    const files = await templateFiles(runner);
    expect(matchPatterns(files, fields.submit.files).unmatched).toEqual([]);
    expect(matchPatterns(files, fields.protected).unmatched).toEqual([]);
    expect(fields.protected).toEqual(
      expect.arrayContaining([...DOTNET_PROTECTED_FILES, "tests/**"]),
    );
    const prot = matchPatterns(files, fields.protected).files;
    const submit = matchPatterns(files, fields.submit.files).files;
    expect(submit.filter((file) => prot.includes(file))).toEqual([]);
  });

  it("ファイル名は印字できる ASCII だけで、生成物や作業フォルダーを含まない", async () => {
    for (const file of await templateFiles(runner)) {
      expect(isSafeRelativePattern(file), file).toBe(true);
      expect(/^[\x20-\x7e]+$/.test(file), file).toBe(true);
      expect(
        file
          .split("/")
          .some((segment) =>
            ["bin", "obj", ".stella", "private", "node_modules"].includes(segment),
          ),
        file,
      ).toBe(false);
    }
  });

  it("PackageReference は固定の版で、環境台帳の libraries と TargetFramework に合う", async () => {
    const csproj = await readFile(templateFile(runner, "Task.csproj"), "utf8");
    const refs = [
      ...csproj.matchAll(/<PackageReference\s+Include="([^"]+)"\s+Version="([^"]+)"\s*\/>/g),
    ];
    for (const match of refs) expect(match[2], match[1]).toMatch(/^\d+\.\d+\.\d+$/);
    const env = await readEnvironmentFile((await readTaskFields(runner)).environment);
    expect(Object.fromEntries(refs.map((match) => [match[1], match[2]]))).toEqual(env.libraries);
    const framework = /<TargetFramework>\s*net(\d+)\.0\s*<\/TargetFramework>/.exec(csproj);
    const major = Number(framework?.[1]);
    expect((env.requirements.dotnet as ToolRequirement).majors).toContain(major);
    expect(csproj).toContain("<RestorePackagesWithLockFile>true</RestorePackagesWithLockFile>");
    expect(csproj).toContain("<EnableDefaultCompileItems>false</EnableDefaultCompileItems>");
    const compile = [...csproj.matchAll(/<Compile\s+Include="([^"]+)"\s*\/>/g)].map(
      (match) => match[1],
    );
    expect(compile).toEqual([
      "src/**/*.cs",
      "tests/**/*.cs",
      "src/$(StellaProblem).cs",
      "tests/$(StellaProblem).test.cs",
    ]);
    expect(csproj).toContain('<Compile Remove="tests/**/*.test.cs" />');
    expect(csproj).toContain('<Compile Remove="tests/*Tests.cs" />');
    expect((await readTaskFields(runner)).submit.files).toEqual(["src/**/*.cs"]);
  });

  it("packages.lock.json は Task.csproj の直接参照を固定し、各項目に contentHash がある", async () => {
    const env = await readEnvironmentFile((await readTaskFields(runner)).environment);
    const lock = await readJson<{
      version: number;
      dependencies: Record<string, Record<string, NuGetLockEntry>>;
    }>(templateFile(runner, "packages.lock.json"));
    expect(lock.version).toBe(1);
    const graph = lock.dependencies["net10.0"];
    expect(graph).toBeDefined();
    if (!graph) return;
    const direct = Object.fromEntries(
      Object.entries(graph).flatMap(([name, entry]) =>
        entry.type === "Direct" ? [[name, entry.resolved]] : [],
      ),
    );
    expect(direct).toEqual(env.libraries);
    for (const [name, entry] of Object.entries(graph)) {
      if (entry.type === "Direct") {
        expect(entry.requested, name).toBe(`[${env.libraries[name]}, )`);
        expect(entry.resolved, name).toBe(env.libraries[name]);
      }
      expect(entry.contentHash, name).toEqual(expect.any(String));
      expect(entry.contentHash?.length, name).toBeGreaterThan(0);
    }
  });

  it("出力先は .stella/dotnet で、NuGet の取得元は nuget.org だけ", async () => {
    const props = await readFile(templateFile(runner, "Directory.Build.props"), "utf8");
    expect(props).toContain(`<BaseOutputPath>$(MSBuildThisFileDirectory)${DOTNET_OUTPUT_DIR}/bin/`);
    expect(props).toContain(
      `<BaseIntermediateOutputPath>$(MSBuildThisFileDirectory)${DOTNET_OUTPUT_DIR}/obj/`,
    );
    const targets = await readFile(templateFile(runner, "Directory.Build.targets"), "utf8");
    expect(targets).toContain("<Project");
    const nuget = await readFile(templateFile(runner, "NuGet.config"), "utf8");
    expect(nuget).toContain("<clear />");
    expect([...nuget.matchAll(/value="([^"]+)"/g)].map((match) => match[1])).toEqual([
      "https://api.nuget.org/v3/index.json",
    ]);
  });

  it.runIf(live.run)(
    "テンプレートを本物の dotnet で通し、2 回目は依存パッケージの準備を省略する",
    async () => {
      if (live.command === null) throw new Error(live.reason);
      const dir = await mkdtemp(path.join(tmpdir(), "stella-dotnet-template-"));
      try {
        await cp(path.join(TEMPLATES_DIR, runner, "starter"), dir, { recursive: true });
        await cp(path.join(TEMPLATES_DIR, runner, "tests"), path.join(dir, "tests"), {
          recursive: true,
        });
        await mkdir(path.join(dir, ".stella"), { recursive: true });
        await writeFile(
          path.join(dir, ".stella", "task.json"),
          `${JSON.stringify(await templateManifest(runner), null, 2)}\n`,
        );
        const loaded = await loadTask(dir);
        if (!loaded.ok) throw new Error(loaded.errors.join("\n"));
        const run = () =>
          runTask({
            root: loaded.root,
            manifest: loaded.manifest,
            manifestSha256: loaded.manifestSha256,
          });
        const first = await run();
        expect(first.outcome).toBe("passed");
        expect(
          first.steps
            .filter((step) => step.id === "deps" || step.id === "build" || step.id === "test")
            .map((step) => [step.id, step.status]),
        ).toEqual([
          ["deps", "passed"],
          ["build", "passed"],
          ["test", "passed"],
        ]);
        const tests = first.steps.find((step) => step.id === "test")?.tests ?? [];
        expect(tests.length).toBeGreaterThanOrEqual(4);
        expect(tests.every((test) => test.status === "passed")).toBe(true);
        expect(canSubmit(first)).toBe(true);
        const second = await run();
        expect(second.steps.find((step) => step.id === "deps")?.status).toBe("skipped");
      } finally {
        // Windows では dotnet test のあと testhost.exe が少しの間ロックされ、削除が EPERM になる。
        await rm(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
      }
    },
    300_000,
  );

  it.runIf(live.run)(
    "壊れた別の問題があっても、指定した問題の build と test は通る",
    async () => {
      if (live.command === null) throw new Error(live.reason);
      const dir = await mkdtemp(path.join(tmpdir(), "stella-dotnet-problem-"));
      try {
        await cp(path.join(TEMPLATES_DIR, runner, "starter"), dir, { recursive: true });
        await cp(path.join(TEMPLATES_DIR, runner, "tests"), path.join(dir, "tests"), {
          recursive: true,
        });
        await writeFile(
          path.join(dir, "src", "a.cs"),
          "public static class ProblemA { public static int Broken( => 1 }\n",
        );
        await writeFile(
          path.join(dir, "src", "b.cs"),
          "public static class ProblemB { public static int Double(int n) => n * 2; }\n",
        );
        await writeFile(
          path.join(dir, "tests", "b.test.cs"),
          [
            "public class ProblemBTests {",
            "    [Fact]",
            "    public void Doubles() { Assert.Equal(4, ProblemB.Double(2)); }",
            "}",
            "",
          ].join("\n"),
        );
        await mkdir(path.join(dir, ".stella"), { recursive: true });
        const manifest = await templateManifest(runner, {
          problems: [
            { id: "a", title: "壊れている" },
            { id: "b", title: "通る" },
          ],
        });
        await writeFile(
          path.join(dir, ".stella", "task.json"),
          `${JSON.stringify(manifest, null, 2)}\n`,
        );
        const loaded = await loadTask(dir);
        if (!loaded.ok) throw new Error(loaded.errors.join("\n"));
        const run = (problem?: string) =>
          runTask({
            root: loaded.root,
            manifest: loaded.manifest,
            manifestSha256: loaded.manifestSha256,
            ...(problem ? { problem } : {}),
          });
        const whole = await run();
        expect(whole.steps.find((step) => step.id === "build")?.status).toBe("failed");
        expect(whole).not.toHaveProperty("problemId");
        const focused = await run("b");
        expect(focused.problemId).toBe("b");
        expect(
          focused.steps
            .filter((step) => step.id === "build" || step.id === "test")
            .map((step) => [step.id, step.status]),
        ).toEqual([
          ["build", "passed"],
          ["test", "passed"],
        ]);
        expect(focused.files.map((file) => file.path)).toEqual(["src/b.cs"]);
        expect(focused.protected.map((file) => file.path)).toEqual(
          expect.arrayContaining(["tests/b.test.cs", "tests/AnswersTests.cs"]),
        );
      } finally {
        await rm(dir, { recursive: true, force: true });
      }
    },
    300_000,
  );
});

it("共有の tsgolint の lockfile に対象 OS と CPU のネイティブ部品がそろう", async () => {
  const resources = new URL("../../resources/tools/tsgolint/", import.meta.url);
  const pkg = JSON.parse(await readFile(new URL("package.json", resources), "utf8")) as {
    dependencies: Record<string, string>;
  };
  const lock = JSON.parse(await readFile(new URL("package-lock.json", resources), "utf8")) as {
    packages: Record<string, LockEntry>;
  };
  const version = "7.0.2007";
  expect(pkg.dependencies).toEqual({ "oxlint-tsgolint": version });
  expect(lock.packages[""]?.dependencies).toEqual(pkg.dependencies);
  const wrapper = lock.packages["node_modules/oxlint-tsgolint"];
  expect(wrapper?.version).toBe(version);
  const expected = Object.fromEntries(
    ["darwin", "linux", "win32"].flatMap((os) =>
      ["arm64", "x64"].map((cpu) => {
        const name = `@oxlint-tsgolint/${os}-${cpu}`;
        expect(lock.packages[`node_modules/${name}`]).toMatchObject({
          version,
          cpu: [cpu],
          os: [os],
          optional: true,
          integrity: expect.stringMatching(/^sha512-/),
        });
        return [name, version];
      }),
    ),
  );
  expect(wrapper?.optionalDependencies).toEqual(expected);
});
