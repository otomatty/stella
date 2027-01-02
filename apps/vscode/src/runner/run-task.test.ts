import { execFile } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import type { TaskManifest } from "@stella/shared/tasks/manifest";
import { canSubmit, type RunStepResult } from "@stella/shared/tasks/run-result";
import { contentHash, verifyTaskSubmission } from "@stella/shared/tasks/submission";
import { describe, expect, it, vi } from "vitest";
import {
  findTaskRoot,
  formatRunTargets,
  formatTaskText,
  importedEditableFiles,
  loadTask,
  normalizeTaskRoot,
  prepareTaskDependencies,
  type RunProgress,
  runTask,
  sameTaskRoot,
  saveRunResult,
  unmetNeed,
} from "./run-task.js";
import { parsePorcelainZ, type StepDefinition } from "./steps.js";

const execFileAsync = promisify(execFile);

const NODE = process.execPath;

describe("normalizeTaskRoot", () => {
  it.each([
    ["c:\\Users\\a\\task", "C:\\Users\\a\\task"],
    ["c:/Users/a/task", "C:/Users/a/task"],
    ["C:\\Users\\a\\task", "C:\\Users\\a\\task"],
    ["\\\\server\\share\\task", "\\\\server\\share\\task"],
    ["/home/a/task", "/home/a/task"],
  ])("win32 では先頭のドライブ文字だけを大文字にする: %s", (root, expected) => {
    expect(normalizeTaskRoot(root, "win32")).toBe(expected);
  });

  it.each(["linux", "darwin"] as const)("%s ではパスを変えない", (platform) => {
    for (const root of ["c:\\x", "/home/a/task"]) {
      expect(normalizeTaskRoot(root, platform)).toBe(root);
    }
  });
});

describe("sameTaskRoot", () => {
  it.each([
    ["C:\\a\\b", "c:\\a\\b", "win32", true],
    ["c:\\a\\b", "C:\\a\\b", "win32", true],
    ["C:\\a\\b", "c:\\A\\b", "win32", false],
    ["C:\\a\\b", "c:\\a\\b", "linux", false],
    [undefined, "C:\\a\\b", "win32", false],
    ["C:\\a\\b", undefined, "win32", false],
    [undefined, undefined, "win32", false],
  ] as const)("%s と %s を %s で比べると %s", (a, b, platform, expected) => {
    expect(sameTaskRoot(a, b, platform)).toBe(expected);
  });
});

async function makeTask(files: Record<string, string>): Promise<string> {
  const root = await mkdtemp(path.join(tmpdir(), "stella-task-"));
  for (const [rel, content] of Object.entries(files)) {
    const file = path.join(root, ...rel.split("/"));
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, content);
  }
  return root;
}

async function makeFile(root: string, rel: string, content: string): Promise<void> {
  const file = path.join(root, ...rel.split("/"));
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, content);
}

/**
 * 課題フォルダーに置く偽の道具。本物と同じ引数を受け取り、本物の出力形式
 * (`__fixtures__/` と同じ形) を書き出す。手順が正しい引数で道具を起動し、
 * その結果を読めることを、実際のプロセス起動ごと確かめる。
 */
function fakePackage(name: string, bin: string, script: string): Record<string, string> {
  return {
    [`node_modules/${name}/package.json`]: JSON.stringify({
      name,
      version: "1.0.0",
      bin: { [bin]: "./cli.cjs" },
    }),
    [`node_modules/${name}/cli.cjs`]: script,
  };
}

const FAKE_VITEST = `
const fs = require("node:fs");
const out = process.argv.find((a) => a.startsWith("--outputFile=")).slice("--outputFile=".length);
const pass = fs.readFileSync("src/filter.js", "utf8").includes(">=");
fs.writeFileSync(out, JSON.stringify({
  success: pass,
  testResults: [{ name: process.cwd() + "/tests/filter.test.js", status: pass ? "passed" : "failed", message: "",
    assertionResults: [{ ancestorTitles: ["selectAtLeast"], title: "k 以上を選ぶ", status: pass ? "passed" : "failed",
      failureMessages: pass ? [] : ["AssertionError: expected [ 7 ] to deeply equal [ 5, 7 ]\\n    at x"] }] }],
}));
process.exit(pass ? 0 : 1);
`;

const FAKE_ESLINT = `
const fs = require("node:fs");
const out = process.argv[process.argv.indexOf("--output-file") + 1];
const files = process.argv.slice(process.argv.indexOf("--output-file") + 2);
fs.writeFileSync(out, JSON.stringify(files.map((f) => ({ filePath: require("node:path").resolve(f), messages: [] }))));
`;

const FAKE_PRETTIER = `
const files = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const broken = files.filter((f) => require("node:fs").readFileSync(f, "utf8").includes("((("));
if (broken.length > 0) {
  require("node:fs").writeSync(2, "[error] " + broken[0] + ": SyntaxError: Unexpected token (2:1)");
  process.exit(2);
}
const ugly = files.filter((f) => require("node:fs").readFileSync(f, "utf8").includes("  ;"));
if (ugly.length > 0) {
  require("node:fs").writeSync(1, ugly.join("\\n") + "\\n");
  process.exitCode = 1;
}
`;

const FAKE_NPM = `
const fs = require("node:fs");
fs.mkdirSync("node_modules", { recursive: true });
fs.writeFileSync("npm-args.json", JSON.stringify(process.argv.slice(2)));
`;

function manifest(overrides: Partial<TaskManifest> = {}): TaskManifest {
  return {
    schemaVersion: 1,
    problems: [{ id: "filter", title: "問題" }],
    id: "javascript-data-basics/u03-filter/q01",
    title: "整数から k 以上を選ぶ",
    kind: "basic",
    runner: "node-test",
    submit: { files: ["src/filter.js"] },
    protected: ["tests/**"],
    checks: { lint: true, format: true },
    ...overrides,
  };
}

async function vitestTask(source: string): Promise<{ root: string; npmCli: string }> {
  const root = await makeTask({
    "package.json": JSON.stringify({ name: "task", private: true }),
    "package-lock.json": "{}",
    "src/filter.js": source,
    "tests/filter.test.js": "// 配布したテスト\r\n",
    ...fakePackage("vitest", "vitest", FAKE_VITEST),
    ...fakePackage("eslint", "eslint", FAKE_ESLINT),
    ...fakePackage("prettier", "prettier", FAKE_PRETTIER),
  });
  const npmCli = path.join(root, "..", `${path.basename(root)}-npm-cli.cjs`);
  await writeFile(npmCli, FAKE_NPM);
  return { root, npmCli };
}

const FAKE_PRETTIER_STDIN = `
const chunks = [];
process.stdin.on("data", (chunk) => chunks.push(chunk));
process.stdin.on("end", () => {
  const text = Buffer.concat(chunks).toString("utf8");
  if (text.includes("(((")) {
    require("node:fs").writeSync(2, "[error] stdin: SyntaxError: Unexpected token (2:1)");
    process.exit(2);
  }
  process.stdout.write(text.replaceAll("  ;", ";"));
});
`;

describe("formatTaskText", () => {
  async function prettierTask(): Promise<{ root: string; npmCli: string }> {
    const { root, npmCli } = await vitestTask("export const f = 1;\n");
    await writeFile(path.join(root, "node_modules/prettier/cli.cjs"), FAKE_PRETTIER_STDIN);
    return { root, npmCli };
  }

  it("確認と同じ Prettier でテキストを整形する", async () => {
    const { root, npmCli } = await prettierTask();
    try {
      const result = await formatTaskText({
        root,
        manifest: manifest(),
        file: "src/filter.js",
        text: "export const f = 1  ;\n",
        toolchain: { node: NODE, npm: { file: NODE, prefixArgs: [npmCli] } },
      });
      expect(result).toEqual({ ok: true, text: "export const f = 1;\n" });
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it("整形後の本文を実行ログに流さない", async () => {
    const { root, npmCli } = await prettierTask();
    try {
      const log = vi.fn();
      const result = await formatTaskText({
        root,
        manifest: manifest(),
        file: "src/filter.js",
        text: "export const SECRET_BODY = 1  ;\n",
        log,
        toolchain: { node: NODE, npm: { file: NODE, prefixArgs: [npmCli] } },
      });
      expect(result).toEqual({
        ok: true,
        text: "export const SECRET_BODY = 1;\n",
      });
      expect(log.mock.calls.map(([text]) => String(text)).join("")).not.toContain("SECRET_BODY");
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it("整形を確かめない課題では実行しない", async () => {
    const { root, npmCli } = await prettierTask();
    try {
      const result = await formatTaskText({
        root,
        manifest: manifest({ checks: { lint: true, format: false } }),
        file: "src/filter.js",
        text: "export const f = 1  ;\n",
        toolchain: { node: NODE, npm: { file: NODE, prefixArgs: [npmCli] } },
      });
      expect(result).toEqual({
        ok: false,
        summary: "この課題は整形を確かめません",
      });
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it.each(["../outside.js", "/tmp/outside.js", "C:\\outside.js", "src/filter.js\0.ts", ""])(
    "課題フォルダーの外・絶対パス・NUL は実行せずに失敗にする: %j",
    async (file) => {
      const { root, npmCli } = await prettierTask();
      try {
        const result = await formatTaskText({
          root,
          manifest: manifest(),
          file,
          text: "export const f = 1  ;\n",
          toolchain: { node: NODE, npm: { file: NODE, prefixArgs: [npmCli] } },
        });
        expect(result).toEqual({
          ok: false,
          summary: "課題フォルダーの中のファイルだけ整形できます",
        });
      } finally {
        await rm(root, { recursive: true, force: true });
      }
    },
  );

  it("道具が失敗したら要約を返す", async () => {
    const { root, npmCli } = await prettierTask();
    try {
      const result = await formatTaskText({
        root,
        manifest: manifest(),
        file: "src/filter.js",
        text: "export const f = (((\n",
        toolchain: { node: NODE, npm: { file: NODE, prefixArgs: [npmCli] } },
      });
      expect(result.ok).toBe(false);
      if (result.ok) return;
      expect(result.summary).toMatch(/構文の誤り/);
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it("toolchain 2 で共有の bun が無ければ準備の失敗を返す", async () => {
    const root = await makeTask({ "src/filter.js": "export const f = 1;\n" });
    try {
      const result = await formatTaskText({
        root,
        manifest: manifest({ toolchain: 2 }),
        file: "src/filter.js",
        text: "export const f = 1;\n",
        toolchain: { node: NODE, npm: null },
      });
      expect(result).toEqual({
        ok: false,
        summary: "整形の道具 (bun) を準備できませんでした。ネットワークの接続を確認してください",
      });
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });
});

describe("formatRunTargets", () => {
  const original = "export const f = 1  ;\r\n";
  const formatted = "export const f = 1;\r\n";
  const filter = "src/filter.js";
  const other = "src/other.js";
  const ignored = "src/ignored.js";
  const clean = "src/clean.js";
  const config = manifest({
    problems: [
      { id: "filter", title: "問題" },
      { id: "other", title: "次の問題" },
    ],
    submit: { files: ["src/*.js"] },
  });

  async function withTask(
    test: (options: Parameters<typeof formatRunTargets>[0]) => Promise<void>,
    script = `if (process.argv.some((arg) => arg.startsWith("--stdin-filepath="))) {
      const fs = require("node:fs");
      const text = fs.readFileSync(0, "utf8");
      fs.writeSync(1, text.replaceAll("  ;", ";"));
    } else {
      process.argv = process.argv.filter((arg) => arg !== "./src/ignored.js");
      ${FAKE_PRETTIER}
    }`,
  ) {
    const root = await makeTask({
      [filter]: original,
      [other]: original,
      [ignored]: original,
      [clean]: formatted,
      ...fakePackage("prettier", "prettier", script),
    });
    try {
      await test({ root, manifest: config, toolchain: { node: NODE, npm: null } });
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  }

  it("整形の道具が対象とした未整形のファイルだけを返す", async () => {
    await withTask(async (options) => {
      expect(await formatRunTargets(options)).toEqual([
        { file: filter, original, formatted },
        { file: other, original, formatted },
      ]);
      expect(await readFile(path.join(options.root, filter), "utf8")).toBe(original);
    });
  });

  it("整形を使わない課題では道具を起動しない", async () => {
    await withTask(async (options) => {
      const log = vi.fn();
      expect(
        await formatRunTargets({
          ...options,
          manifest: { ...config, checks: { lint: false, format: false } },
          log,
        }),
      ).toEqual([]);
      expect(log).not.toHaveBeenCalled();
    });
  });

  it("保護された配布ファイルは整形しない", async () => {
    await withTask(async (options) => {
      expect(
        await formatRunTargets({
          ...options,
          manifest: { ...config, protected: [filter] },
        }),
      ).toEqual([{ file: other, original, formatted }]);
    });
  });

  it("問題を指定するとその問題のファイルだけを整形する", async () => {
    await withTask(async (options) => {
      expect(await formatRunTargets({ ...options, problem: "filter" })).toEqual([
        { file: filter, original, formatted },
      ]);
    });
  });

  it("フォルダー単位の問題は提出 glob の外でも問題の中のファイルを整形する", async () => {
    await withTask(async (options) => {
      const file = "src/filter/lib/index.js";
      await makeFile(options.root, file, original);
      expect(
        await formatRunTargets({
          ...options,
          problem: "filter",
          manifest: { ...config, problems: [{ id: "filter", title: "問題", folder: true }] },
        }),
      ).toEqual([{ file, original, formatted }]);
    });
  });

  it("UTF-8 で読めないファイルと BOM が消えるファイルは飛ばす", async () => {
    await withTask(
      async (options) => {
        await writeFile(path.join(options.root, filter), Buffer.from([0xff, 0x3b]));
        await makeFile(options.root, other, `\uFEFF${original}`);
        expect(
          await formatRunTargets({
            ...options,
            manifest: { ...config, submit: { files: [filter, other] } },
          }),
        ).toEqual([]);
      },
      `if (process.argv.some((arg) => arg.startsWith("--stdin-filepath="))) {
      require("node:fs").writeSync(1, ${JSON.stringify(formatted)});
    } else {
      ${FAKE_PRETTIER}
    }`,
    );
  });

  it("構文の誤りがあるときは整形結果を返さない", async () => {
    await withTask(async (options) => {
      await makeFile(options.root, filter, "export const f = (((\n");
      expect(await formatRunTargets({ ...options, problem: "filter" })).toEqual([]);
    });
  });

  it("整形の道具が失敗したときは整形結果を返さない", async () => {
    await withTask(async (options) => {
      expect(await formatRunTargets(options)).toEqual([]);
      expect(await formatRunTargets({ ...options, manifest: { ...config, toolchain: 2 } })).toEqual(
        [],
      );
    }, "process.exit(2);");
  });

  it("整形の道具を実行中に中断すると整形結果を返さない", async () => {
    await withTask(async (options) => {
      const controller = new AbortController();
      const log = vi.fn((text: string) => {
        if (text.includes("format-started")) controller.abort();
      });
      expect(await formatRunTargets({ ...options, signal: controller.signal, log })).toEqual([]);
      expect(controller.signal.aborted).toBe(true);
    }, 'require("node:fs").writeSync(2, "format-started"); setTimeout(() => {}, 30_000);');
  });
});

describe("prepareTaskDependencies", () => {
  it("toolchain 2 は課題の依存を用意してから共有の bun を準備する", async () => {
    const base = await mkdtemp(path.join(tmpdir(), "stella-prepare-bun-"));
    const root = path.join(base, "task");
    const storageDir = path.join(base, "storage");
    const calls = path.join(base, "npm-calls.jsonl");
    const npmCli = path.join(base, "npm-cli.cjs");
    try {
      await makeFile(root, "package.json", '{"name":"task","private":true}');
      await makeFile(root, "package-lock.json", "{}");
      await makeFile(root, "node_modules/vitest/package.json", "{}");
      await writeFile(
        npmCli,
        `const fs = require("node:fs");
fs.appendFileSync(${JSON.stringify(calls)}, JSON.stringify(process.argv.slice(2)) + "\\n");
if (process.argv.includes("--ignore-scripts")) process.exitCode = 1;`,
      );
      const options = {
        root,
        manifest: manifest({ toolchain: 2, checks: { lint: false, format: true } }),
        toolchain: { node: NODE, npm: { file: NODE, prefixArgs: [npmCli] } },
        sharedTools: {
          storageDir,
          bunResourcesDir: fileURLToPath(new URL("../../resources/tools/bun/", import.meta.url)),
        },
        platform: "linux" as const,
      };
      const steps = await prepareTaskDependencies(options);
      expect(steps.map(({ id, status }) => [id, status])).toEqual([
        ["deps", "passed"],
        ["format", "error"],
      ]);
      expect(steps[1]?.summary).toContain("整形の道具 (bun) を準備できませんでした");
      expect(
        (await readFile(calls, "utf8"))
          .trim()
          .split("\n")
          .map((line) => JSON.parse(line)),
      ).toEqual([
        ["ci", "--no-audit", "--no-fund", "--loglevel=error"],
        ["ci", "--ignore-scripts", "--no-audit", "--no-fund", "--loglevel=error"],
      ]);
      const second = await prepareTaskDependencies({
        ...options,
        manifest: {
          ...options.manifest,
          checks: { lint: false, format: false },
        },
      });
      expect(second.map(({ id, status }) => [id, status])).toEqual([["deps", "skipped"]]);
    } finally {
      await rm(base, { recursive: true, force: true });
    }
  });

  it("依存とブラウザだけを準備し、確認の結果は保存しない", async () => {
    const root = await makeTask({
      "package.json": JSON.stringify({ name: "task", private: true }),
      "package-lock.json": "{}",
      "npm-cli.cjs": FAKE_NPM,
      ...fakePackage(
        "@playwright/test",
        "playwright",
        'require("node:fs").writeFileSync("playwright-args.json", JSON.stringify(process.argv.slice(2)));',
      ),
    });
    try {
      const options = {
        root,
        manifest: manifest({ runner: "e2e", checks: { lint: false, format: false } }),
        toolchain: {
          node: NODE,
          npm: { file: NODE, prefixArgs: [path.join(root, "npm-cli.cjs")] },
        },
      };
      const steps = await prepareTaskDependencies(options);
      expect(steps.map(({ id, status }) => [id, status])).toEqual([
        ["deps", "passed"],
        ["browsers", "passed"],
      ]);
      expect(JSON.parse(await readFile(path.join(root, "playwright-args.json"), "utf8"))).toEqual([
        "install",
        "chromium",
      ]);
      await expect(readFile(path.join(root, ".stella", "last-run.json"))).rejects.toMatchObject({
        code: "ENOENT",
      });

      const checked = await runTask({ ...options, manifestSha256: "" });
      expect(checked.steps.slice(0, 2)).toMatchObject([
        { id: "deps", status: "skipped", summary: "準備済みです" },
        { id: "browsers", status: "skipped", summary: "準備済みです" },
      ]);
      await writeFile(path.join(root, "package-lock.json"), "{\n}\n");
      const updated = await prepareTaskDependencies(options);
      expect(updated[0]).toMatchObject({ id: "deps", status: "passed" });
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });
});

describe("runTask (SQL の問題)", () => {
  it("選んだ問題の answer.sql だけを提出対象にし、表は手元だけで表示する", async () => {
    const preview = { columns: ["code"], rows: [["007"], ["007"]] };
    const root = await makeTask({
      "package.json": '{"name":"sql","private":true}',
      "package-lock.json": "{}",
      "npm-cli.cjs": FAKE_NPM,
      "src/q01/answer.sql": "SELECT code FROM products;",
      "src/q02/answer.sql": "-- まだ書いていない",
      "tests/q01.test.ts": "// 配布されたテスト",
      "node_modules/@electric-sql/pglite/package.json": "{}",
      ...fakePackage(
        "vitest",
        "vitest",
        `
        const out = process.argv.find(a => a.startsWith("--outputFile=")).slice("--outputFile=".length);
        if (!process.argv.some(arg => arg.endsWith("q01.test.ts"))) process.exit(1);
        require("node:fs").writeFileSync(out, JSON.stringify({
          success: true,
          testResults: [{ name: process.cwd() + "/tests/q01.test.ts", assertionResults: [
            { title: "表の確認", status: "passed", meta: { stellaSql: ${JSON.stringify(preview)} } }
          ] }]
        }));
      `,
      ),
    });
    try {
      const onSqlPreview = vi.fn();
      const result = await runTask({
        root,
        problem: "q01",
        manifestSha256: "",
        manifest: manifest({
          runner: "db",
          checks: { lint: false, format: false },
          submit: { files: ["src/*/answer.sql"] },
          problems: [
            { id: "q01", title: "商品", folder: true },
            { id: "q02", title: "発送", folder: true },
          ],
        }),
        toolchain: {
          node: NODE,
          npm: { file: NODE, prefixArgs: [path.join(root, "npm-cli.cjs")] },
        },
        onSqlPreview,
      });
      expect(result.outcome).toBe("passed");
      expect(result.files.map(({ path }) => path)).toEqual(["src/q01/answer.sql"]);
      expect(onSqlPreview).toHaveBeenCalledWith(preview);
      expect(JSON.stringify(result)).not.toContain('"007"');
      expect(result).not.toHaveProperty("sqlPreview");
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });
});

describe("runTask (ブラウザー操作の問題)", () => {
  it.each(["e2e", "next-app"] as const)("%s は選んだ問題のテストに絞る", async (runner) => {
    const testFile = "tests/q01-demo.spec.js";
    const root = await makeTask({
      "package.json": "{}",
      "package-lock.json": "{}",
      "npm-cli.cjs": FAKE_NPM,
      "src/q01-demo/index.js": "",
      [testFile]: "",
      ...fakePackage(
        "@playwright/test",
        "playwright",
        `const fs = require("node:fs");
const args = process.argv.slice(2);
if (args[0] === "test") {
  fs.writeFileSync("playwright-args.json", JSON.stringify(args));
  fs.writeFileSync(process.env.PLAYWRIGHT_JSON_OUTPUT_FILE, JSON.stringify({
    suites: [{ specs: [{ title: "ToDo", file: ${JSON.stringify(testFile)}, tests: [{ status: "expected" }] }] }]
  }));
}`,
      ),
      ...fakePackage("next", "next", 'if (process.argv[2] !== "build") process.exit(1);'),
    });
    try {
      const options = {
        root,
        manifest: manifest({
          runner,
          checks: { lint: false, format: false },
          submit: { files: ["src/q01-demo/**"] },
          problems: [{ id: "q01-demo", title: "ToDo", folder: true }],
        }),
        manifestSha256: "",
        toolchain: {
          node: NODE,
          npm: { file: NODE, prefixArgs: [path.join(root, "npm-cli.cjs")] },
        },
      };
      const result = await runTask({ ...options, problem: "q01-demo" });
      expect(result.outcome).toBe("passed");
      expect(result.files.map(({ path }) => path)).toEqual(["src/q01-demo/index.js"]);
      expect(result.steps.find(({ id }) => id === "build")?.status).toBe(
        runner === "next-app" ? "passed" : undefined,
      );
      const readArgs = async () =>
        JSON.parse(await readFile(path.join(root, "playwright-args.json"), "utf8")) as string[];
      const args = await readArgs();
      expect(args).toEqual(["test", "--reporter=json", expect.any(String)]);
      const filter = new RegExp(args[2] ?? "");
      expect(filter.test(`/task/${testFile}`)).toBe(true);
      expect(filter.test(String.raw`C:\task\tests\q01-demo.spec.js`)).toBe(true);
      expect(filter.test("/task/tests/other-q01-demo.spec.js")).toBe(false);
      expect(filter.test("/task/tests/q01-demoXspecXjs")).toBe(false);
      await runTask(options);
      expect(await readArgs()).toEqual(["test", "--reporter=json"]);
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });
});

describe("runTask (Vitest の手順)", () => {
  it("依存の準備 → lint → 整形 → テスト → 提出ファイルの確認を通す", async () => {
    const { root, npmCli } = await vitestTask(
      "export const f = (v, k) => v.filter((x) => x >= k);\n",
    );
    const logs: string[] = [];
    const events: RunProgress[] = [];
    const task = manifest();
    const manifestText = JSON.stringify(task);
    const manifestSha256 = await contentHash(Buffer.from(manifestText));
    const result = await runTask({
      root,
      manifest: task,
      manifestSha256,
      problem: "filter",
      toolchain: { node: NODE, npm: { file: NODE, prefixArgs: [npmCli] } },
      log: (text) => logs.push(text),
      onProgress: (event) => events.push(event),
    });
    expect(result.steps.map((s) => [s.id, s.status])).toEqual([
      ["deps", "passed"],
      ["lint", "passed"],
      ["format", "passed"],
      ["test", "passed"],
      ["files", "passed"],
    ]);
    expect(events).toEqual([
      {
        type: "plan",
        steps: [
          { id: "deps", label: "依存パッケージの準備" },
          { id: "lint", label: "lint (ESLint)" },
          { id: "format", label: "整形 (Prettier)" },
          { id: "test", label: "テスト (Vitest)" },
          { id: "files", label: "提出するファイルの確認" },
        ],
      },
      ...result.steps.flatMap((step, index) => [
        { type: "step-start", index },
        { type: "step-finish", index, step },
      ]),
    ]);
    expect(result.outcome).toBe("passed");
    expect(result.problemId).toBe("filter");
    expect(result).not.toHaveProperty("importedFiles");
    expect(result.toolVersions.node).toBe(process.version);
    expect(result.files.map((f) => f.path)).toEqual(["src/filter.js"]);
    expect(result.protected.map((f) => f.path)).toEqual(["tests/filter.test.js"]);
    // lockfile があるので npm ci。
    expect(JSON.parse(await readFile(path.join(root, "npm-args.json"), "utf8"))).toEqual([
      "ci",
      "--no-audit",
      "--no-fund",
      "--loglevel=error",
    ]);
    expect(logs.join("")).toContain("▶ テスト (Vitest)");

    // 2 回目は依存の準備を省く。
    const again = await runTask({
      root,
      manifest: task,
      manifestSha256,
      problem: "filter",
      toolchain: { node: NODE, npm: { file: NODE, prefixArgs: [npmCli] } },
    });
    expect(again.steps[0]).toMatchObject({
      id: "deps",
      status: "skipped",
      summary: "準備済みです",
    });
    const encodedFiles = {
      ".stella/task.json": Buffer.from(manifestText).toString("base64"),
      "src/filter.js": (await readFile(path.join(root, "src/filter.js"))).toString("base64"),
      "tests/filter.test.js": (await readFile(path.join(root, "tests/filter.test.js"))).toString(
        "base64",
      ),
    };
    // runnerが実際に返した再実行の結果を、そのまま提出の機械照合に通す。
    expect(
      (
        await verifyTaskSubmission(
          {
            taskId: task.id,
            contentHash: "a".repeat(64),
            mode: "submit",
            problemId: "filter",
            files: [{ path: "src/filter.js", content: encodedFiles["src/filter.js"] }],
            localResult: again,
            protected: again.protected,
            explanation: "境界値を含めて確認しました",
          },
          { manifest: task, contentHash: "a".repeat(64), files: encodedFiles },
        )
      ).check.matched,
    ).toBe(true);

    // 道具のパッケージが消えていれば、印が同じでも準備をやり直す。
    await rm(path.join(root, "node_modules", "vitest"), { recursive: true });
    const afterRemoval = await runTask({
      root,
      manifest: manifest(),
      manifestSha256: "m",
      problem: "filter",
      toolchain: { node: NODE, npm: { file: NODE, prefixArgs: [npmCli] } },
    });
    expect(afterRemoval.steps[0]).toMatchObject({ id: "deps", status: "passed" });
  });

  it("テストと整形の失敗をまとめて返す (失敗では止めない)", async () => {
    const { root, npmCli } = await vitestTask(
      "export const f = (v, k) => v.filter((x) => x > k)  ;\n",
    );
    const result = await runTask({
      root,
      manifest: manifest(),
      manifestSha256: "m",
      problem: "filter",
      toolchain: { node: NODE, npm: { file: NODE, prefixArgs: [npmCli] } },
    });
    expect(result.outcome).toBe("failed");
    const format = result.steps.find((s) => s.id === "format");
    expect(format).toMatchObject({ status: "failed", files: ["src/filter.js"] });
    const test = result.steps.find((s) => s.id === "test");
    expect(test?.status).toBe("failed");
    expect(test?.tests?.[0]).toMatchObject({
      name: "selectAtLeast › k 以上を選ぶ",
      file: "tests/filter.test.js",
      message: "AssertionError: expected [ 7 ] to deeply equal [ 5, 7 ]",
    });
  });

  it("構文の誤りで整形を確かめられないときは、環境ではなく要修正にする", async () => {
    const { root, npmCli } = await vitestTask("export const f = (((\n");
    const result = await runTask({
      root,
      manifest: manifest(),
      manifestSha256: "m",
      problem: "filter",
      toolchain: { node: NODE, npm: { file: NODE, prefixArgs: [npmCli] } },
    });
    const format = result.steps.find((s) => s.id === "format");
    expect(format?.status).toBe("failed");
    expect(format?.summary).toMatch(/構文の誤り/);
  });

  it("lockfile が無ければ npm install。作られた lockfile で次から準備を省く", async () => {
    const { root } = await vitestTask("export const f = (v, k) => v.filter((x) => x >= k);\n");
    await rm(path.join(root, "package-lock.json"));
    const npmCli = path.join(root, "..", `${path.basename(root)}-npm-install.cjs`);
    await writeFile(
      npmCli,
      `${FAKE_NPM}\nfs.writeFileSync("package-lock.json", JSON.stringify({ lockfileVersion: 3 }));\n`,
    );
    const toolchain = { node: NODE, npm: { file: NODE, prefixArgs: [npmCli] } };
    const first = await runTask({ root, manifest: manifest(), manifestSha256: "m", toolchain });
    expect(first.steps[0]?.status).toBe("passed");
    expect(JSON.parse(await readFile(path.join(root, "npm-args.json"), "utf8"))[0]).toBe("install");
    const second = await runTask({ root, manifest: manifest(), manifestSha256: "m", toolchain });
    expect(second.steps[0]?.status).toBe("skipped");
  });

  it("Node.js が無ければ環境の問題として止め、残りは省略する", async () => {
    const { root } = await vitestTask("x");
    const events: RunProgress[] = [];
    const result = await runTask({
      root,
      manifest: manifest(),
      manifestSha256: "m",
      toolchain: { node: null, npm: null },
      onProgress: (event) => events.push(event),
    });
    expect(result.outcome).toBe("error");
    expect(result.steps.map((s) => [s.id, s.status])).toEqual([
      ["deps", "error"],
      ["lint", "skipped"],
      ["format", "skipped"],
      ["test", "skipped"],
      ["files", "passed"],
    ]);
    expect(result.steps[0]?.summary).toMatch(/Node\.js が見つかりません/);
    expect(events.slice(1)).toEqual([
      { type: "step-start", index: 0 },
      ...result.steps.slice(0, 4).map((step, index) => ({ type: "step-finish", index, step })),
      { type: "step-start", index: 4 },
      { type: "step-finish", index: 4, step: result.steps[4] },
    ]);
  });

  it("問題つきの課題の全体実行は、提出ファイルが 60 件でも lint と整形を実行する", async () => {
    const { root, npmCli } = await vitestTask(
      "export const f = (v, k) => v.filter((x) => x >= k);\n",
    );
    for (let i = 0; i < 59; i++) await makeFile(root, `src/gen/f${i}.js`, "export {};\n");
    await writeFile(
      path.join(root, "node_modules/eslint/cli.cjs"),
      `
const fs = require("node:fs");
const out = process.argv[process.argv.indexOf("--output-file") + 1];
const files = process.argv.slice(process.argv.indexOf("--output-file") + 2);
fs.writeFileSync("eslint-files.json", JSON.stringify(files));
fs.writeFileSync(out, JSON.stringify(files.map((f) => ({ filePath: require("node:path").resolve(f), messages: [] }))));
`,
    );
    const result = await runTask({
      root,
      manifest: manifest({
        submit: { files: ["src/**/*.js"] },
        problems: [{ id: "filter", title: "選ぶ" }],
      }),
      manifestSha256: "m",
      toolchain: { node: NODE, npm: { file: NODE, prefixArgs: [npmCli] } },
    });
    expect(result.steps.map((s) => [s.id, s.status])).toEqual([
      ["deps", "passed"],
      ["lint", "passed"],
      ["format", "passed"],
      ["test", "passed"],
      ["files", "passed"],
    ]);
    const linted = JSON.parse(
      await readFile(path.join(root, "eslint-files.json"), "utf8"),
    ) as string[];
    expect(linted).toHaveLength(60);
    expect(linted.every((file) => file.startsWith("./src/"))).toBe(true);
    expect(result.steps[4]?.summary).not.toContain("多すぎます");
    expect(result.outcome).toBe("passed");
  });

  it("提出ファイルや配布ファイルが見つからなければ要修正", async () => {
    const { root, npmCli } = await vitestTask(
      "export const f = (v, k) => v.filter((x) => x >= k);\n",
    );
    const result = await runTask({
      root,
      manifest: manifest({
        submit: { files: ["src/fliter.js"] },
        protected: ["tests/**", "vitest.config.js"],
      }),
      manifestSha256: "m",
      toolchain: { node: NODE, npm: { file: NODE, prefixArgs: [npmCli] } },
    });
    const files = result.steps.find((s) => s.id === "files");
    expect(files?.status).toBe("failed");
    expect(files?.files).toEqual(["src/fliter.js", "vitest.config.js"]);
  });
});

describe("runTask (提出の上限)", () => {
  it("上限を超えた提出は要修正にし、ファイルを読み込まない", async () => {
    const root = await makeTask({
      "src/filter.html": "<h1>x</h1>",
      "tests/filter.checks.json": JSON.stringify([
        { type: "file-exists", path: "src/filter.html" },
      ]),
      "src/movie.html": "x".repeat(1024 * 1024 + 1),
    });
    const result = await runTask({
      root,
      manifest: manifest({
        runner: "static-preview",
        submit: { files: ["src/*.html"] },
        protected: [],
        checks: { lint: false, format: false },
      }),
      manifestSha256: "m",
      env: { PATH: "" },
    });
    const files = result.steps.find((s) => s.id === "files");
    expect(files?.status).toBe("failed");
    expect(files?.summary).toContain("src/movie.html が大きすぎます");
    expect(result.files).toEqual([]);
    expect(result.outcome).toBe("failed");
  });
});

describe("runTask (HTML の確認)", () => {
  it("Node.js が無くても動く", async () => {
    const root = await makeTask({
      "tests/filter.checks.json": JSON.stringify([
        { type: "html-document", path: "src/filter.html" },
        { type: "element-text", path: "src/filter.html", tag: "h1", text: "今日の学習予定" },
      ]),
      "src/filter.html":
        '<!doctype html><html lang="ja"><head><meta charset="UTF-8"><title>t</title></head><body><h1>今日の学習予定</h1></body></html>',
    });
    const result = await runTask({
      root,
      manifest: manifest({
        runner: "static-preview",
        submit: { files: ["src/filter.html"] },
        protected: [],
        checks: { lint: false, format: false },
      }),
      manifestSha256: "m",
      env: { PATH: "" },
    });
    expect(result.outcome).toBe("passed");
    expect(result.steps.map((s) => s.id)).toEqual(["static", "files"]);
  });

  it("進捗を受け取る処理が投げても実行結果は同じ", async () => {
    const root = await makeTask({
      "src/filter.html": "<h1>x</h1>",
      "tests/filter.checks.json": JSON.stringify([
        { type: "file-exists", path: "src/filter.html" },
      ]),
    });
    const options = {
      root,
      manifest: manifest({
        runner: "static-preview",
        submit: { files: ["src/filter.html"] },
        protected: [],
        checks: { lint: false, format: false },
      }),
      manifestSha256: "m",
      now: () => new Date(1_000),
    };
    const now = vi.spyOn(Date, "now").mockReturnValue(1_000);
    const onProgress = vi.fn(() => {
      throw new Error("進捗の表示に失敗");
    });
    try {
      const baseline = await runTask(options);
      const result = await runTask({ ...options, onProgress });
      expect(JSON.stringify(result)).toBe(JSON.stringify(baseline));
      expect(onProgress).toHaveBeenCalledTimes(5);
    } finally {
      now.mockRestore();
    }
  });
});

describe("runTask (中断)", () => {
  it("始める前に中断されたら、何も確かめていないので合格にしない", async () => {
    const root = await makeTask({
      "src/filter.html": "<h1>x</h1>",
      "tests/filter.checks.json": JSON.stringify([
        { type: "file-exists", path: "src/filter.html" },
      ]),
    });
    const controller = new AbortController();
    controller.abort();
    const events: RunProgress[] = [];
    const result = await runTask({
      root,
      manifest: manifest({
        runner: "static-preview",
        submit: { files: ["src/filter.html"] },
        protected: [],
        checks: { lint: false, format: false },
      }),
      manifestSha256: "m",
      signal: controller.signal,
      onProgress: (event) => events.push(event),
      env: { PATH: "" },
    });
    expect(result.outcome).toBe("cancelled");
    expect(result.steps.every((s) => s.status === "skipped")).toBe(true);
    expect(result.files).toEqual([]);
    expect(events).toEqual([
      {
        type: "plan",
        steps: [
          { id: "static", label: "HTML の確認" },
          { id: "files", label: "提出するファイルの確認" },
        ],
      },
      { type: "step-finish", index: 0, step: result.steps[0] },
    ]);
  });

  it("Node.js の版を調べている最中に中断しても、例外にせず中断として返す", async () => {
    const { root, npmCli } = await vitestTask("x");
    const controller = new AbortController();
    controller.abort();
    const result = await runTask({
      root,
      manifest: manifest(),
      manifestSha256: "m",
      signal: controller.signal,
      toolchain: { node: NODE, npm: { file: NODE, prefixArgs: [npmCli] } },
    });
    expect(result.outcome).toBe("cancelled");
  });
});

describe("runTask (環境の診断)", () => {
  it("要件と照合し、見つからない道具を報告する", async () => {
    const root = await makeTask({});
    const result = await runTask({
      root,
      manifest: manifest({
        runner: "env-diagnose",
        submit: { files: [] },
        protected: [],
        environment: { node: { min: "18.0.0" }, git: { min: "2.30.0" } },
      }),
      manifestSha256: "m",
      env: { PATH: "" },
      toolchain: { node: NODE, npm: null },
    });
    const diagnose = result.steps[0];
    expect(diagnose?.tests?.map((t) => t.status)).toEqual(["passed", "failed"]);
    expect(diagnose?.tests?.[1]?.message).toMatch(/見つかりません/);
    expect(result.toolVersions.node).toBe(process.version);
    expect(result.steps).toHaveLength(1);
    expect(result.outcome).toBe("failed");
  });

  it("使えない major 版 (Node.js 23 など) は、範囲の中でも要修正にする", async () => {
    const major = Number(process.versions.node.split(".")[0]);
    const root = await makeTask({});
    const result = await runTask({
      root,
      manifest: manifest({
        runner: "env-diagnose",
        submit: { files: [] },
        protected: [],
        environment: { node: { min: `${major - 1}.0.0`, majors: [major - 1, major + 1] } },
      }),
      manifestSha256: "m",
      env: { PATH: "" },
      toolchain: { node: NODE, npm: null },
    });
    const node = result.steps[0]?.tests?.[0];
    expect(node?.status).toBe("failed");
    expect(node?.message).toBe(
      `このバージョンは使えません (${process.versions.node})。${major - 1}.0.0 以上、${major - 1}・${major + 1} 系 が必要です`,
    );
    expect(result.outcome).toBe("failed");
  });
});

describe("runTask (CI と公開の課題)", () => {
  const WORKFLOW = ".github/workflows/deploy.yml";
  const ci = {
    runUrl: "https://github.com/yamada/web-deploy/actions/runs/123456",
    deployUrl: "https://yamada.github.io/web-deploy/",
  };
  const ciManifest = manifest({
    runner: "ci-deploy",
    submit: { files: [] },
    protected: ["tests/**", WORKFLOW, "site/**"],
    checks: { lint: false, format: false },
    problems: [{ id: "publish", title: "公開を確認", check: true }],
  });
  // 受講者の設定 (署名・既定のブランチなど) に左右されないよう、設定を読まずに Git を動かす。
  const gitEnv = {
    ...process.env,
    GIT_CONFIG_NOSYSTEM: "1",
    GIT_CONFIG_GLOBAL: path.join(tmpdir(), "stella-no-gitconfig"),
    GIT_AUTHOR_NAME: "学習者",
    GIT_AUTHOR_EMAIL: "learner@example.com",
    GIT_COMMITTER_NAME: "学習者",
    GIT_COMMITTER_EMAIL: "learner@example.com",
  };
  async function git(root: string, ...args: string[]): Promise<string> {
    const { stdout } = await execFileAsync("git", args, { cwd: root, env: gitEnv });
    return stdout.trim();
  }
  const files = {
    [WORKFLOW]: "name: Deploy\non: push\n",
    "site/index.html": "<h1>公開</h1>\n",
    "tests/publish.checks.json": JSON.stringify({ workflow: WORKFLOW }),
    "tests/a.test.js": "// 配布したテスト\n",
    ".gitignore": "node_modules/\nsecret/\n",
  };
  async function committedRepo(extra: Record<string, string> = {}): Promise<string> {
    const root = await makeTask({ ...files, ...extra });
    await git(root, "init", "-q");
    await git(root, "add", "-A");
    await git(root, "commit", "-q", "-m", "最初のコミット");
    return root;
  }
  function run(root: string, input: typeof ci | null = ci, env: NodeJS.ProcessEnv = gitEnv) {
    return runTask({
      root,
      manifest: ciManifest,
      problem: "publish",
      manifestSha256: "m",
      ci: input ?? undefined,
      env,
    });
  }

  it("コミット済みの課題で、URL と手元のコミットを控えて通す", async () => {
    const root = await committedRepo();
    const result = await run(root);
    expect(result.steps.map((s) => [s.id, s.status])).toEqual([
      ["test", "passed"],
      ["files", "passed"],
    ]);
    expect(result.outcome).toBe("passed");
    expect(result.ci).toEqual({ ...ci, commit: await git(root, "rev-parse", "HEAD") });
    expect(canSubmit(result, true)).toBe(true);
    expect(result.files).toEqual([]);
  });

  it("形の悪い URL は Git を起動する前に要修正にし、控えない", async () => {
    const root = await committedRepo();
    const result = await run(root, {
      runUrl: "https://github.com/yamada/web-deploy/actions/runs/123456/",
      deployUrl: "http://localhost:3000/",
    });
    expect(result.steps[0]).toMatchObject({ status: "failed" });
    expect(result.steps[0]?.summary).toContain("実行の URL");
    expect(result.steps[0]?.summary).toContain("https://");
    expect(result.ci).toBeUndefined();
    expect(canSubmit(result)).toBe(false);
  });

  it("URL が入力されていなければ環境の問題として止める", async () => {
    const root = await committedRepo();
    const result = await run(root, null);
    expect(result.outcome).toBe("error");
    expect(result.steps[0]?.summary).toContain("入力されていません");
  });

  it("Git が無ければ案内する (URL は控える)", async () => {
    const root = await committedRepo();
    const result = await run(root, ci, { PATH: "" });
    expect(result.outcome).toBe("error");
    expect(result.steps[0]?.summary).toContain("Git が見つかりません");
    expect(result.ci).toEqual(ci);
    expect(canSubmit(result)).toBe(false);
  });

  it("リポジトリでないフォルダー・コミットの無いリポジトリ・リポジトリの途中のフォルダーは要修正", async () => {
    const plain = await makeTask(files);
    expect((await run(plain)).steps[0]).toMatchObject({
      status: "failed",
      summary: expect.stringContaining("Git のリポジトリになっていません"),
    });
    const empty = await makeTask(files);
    await git(empty, "init", "-q");
    expect((await run(empty)).steps[0]).toMatchObject({
      status: "failed",
      summary: expect.stringContaining("まだコミットがありません"),
    });
    const parent = await makeTask({ "README.md": "" });
    await git(parent, "init", "-q");
    for (const [rel, content] of Object.entries(files))
      await makeFile(parent, `task/${rel}`, content);
    await git(parent, "add", "-A");
    await git(parent, "commit", "-q", "-m", "x");
    expect((await run(path.join(parent, "task"))).steps[0]).toMatchObject({
      status: "failed",
      summary: expect.stringContaining("リポジトリの一番上"),
    });
  });

  it("コミットしていない変更・コミットしていないファイル・無視したファイルを示す", async () => {
    const root = await committedRepo();
    await writeFile(path.join(root, "site", "index.html"), "<h1>直した</h1>\n");
    await makeFile(root, "site/new.js", "export {};\n");
    await makeFile(root, "tests/secret/ignored.test.js", "");
    await writeFile(path.join(root, ".gitignore"), "node_modules/\nignored.test.js\n");
    await git(root, "add", ".gitignore");
    await git(root, "commit", "-q", "-m", "無視を足す");
    const result = await run(root);
    expect(result.steps[0]).toMatchObject({
      status: "failed",
      files: ["site/index.html", "site/new.js", "tests/secret/ignored.test.js"],
    });
    expect(result.steps[0]?.summary).toContain("コミットしていないファイルが 3 件");
    // コミットは読めたので控える (講師への相談でリンクを開ける)。提出はできない。
    expect(result.ci?.commit).toMatch(/^[0-9a-f]{40}$/);
    expect(canSubmit(result)).toBe(false);
    // 提出・配布でないファイルの変更は問わない。
    await rm(path.join(root, "tests", "secret"), { recursive: true });
    await git(root, "add", "-A");
    await git(root, "commit", "-q", "-m", "すべて");
    await writeFile(path.join(root, "README.md"), "メモ\n");
    expect((await run(root)).steps[0]?.status).toBe("passed");
  });

  it("課題が指定したワークフローが無ければ要修正", async () => {
    const root = await committedRepo();
    await git(root, "rm", "-q", WORKFLOW);
    await git(root, "commit", "-q", "-m", "消した");
    expect((await run(root)).steps[0]).toMatchObject({ status: "failed", files: [WORKFLOW] });
  });

  it.skipIf(process.platform === "win32")(
    "Git は固定の引数で起動し、入力された URL を引数に入れない",
    async () => {
      const root = await committedRepo();
      const bin = await mkdtemp(path.join(tmpdir(), "stella-git-"));
      const log = path.join(bin, "args.log");
      const realGit = (await execFileAsync("which", ["git"])).stdout.trim();
      await writeFile(
        path.join(bin, "git"),
        `#!/bin/sh\nprintf '%s\\n' "$@" >> "${log}"\nexec "${realGit}" "$@"\n`,
        { mode: 0o755 },
      );
      const result = await run(root, ci, { ...gitEnv, PATH: bin });
      expect(result.outcome).toBe("passed");
      const args = await readFile(log, "utf8");
      expect(args).not.toContain("github.com");
      expect(args).not.toContain("github.io");
      expect(args.trim().split("\n")).toEqual([
        "rev-parse",
        "--show-prefix",
        "rev-parse",
        "--verify",
        "--quiet",
        "HEAD",
        "-c",
        "core.fsmonitor=false",
        "status",
        "--porcelain=v1",
        "-z",
        "--untracked-files=no",
        "--ignore-submodules=all",
        "ls-files",
        "-z",
      ]);
    },
  );
});

describe("parsePorcelainZ", () => {
  it("変更のあるファイルと、名前を変えたファイルの元の名前を読む", () => {
    expect([...parsePorcelainZ(" M site/a.js\0R  site/new.js\0site/old.js\0A  b c.txt\0")]).toEqual(
      ["site/a.js", "site/new.js", "site/old.js", "b c.txt"],
    );
    expect(parsePorcelainZ("").size).toBe(0);
  });
});

describe("findTaskRoot / loadTask / saveRunResult", () => {
  it("開いているファイルから課題フォルダーを探し、定義を読む", async () => {
    const root = await makeTask({
      ".stella/task.json": JSON.stringify({
        schemaVersion: 1,
        id: "dev-env-basics/u03-first-page/s01",
        title: "学習予定のページ",
        kind: "independent",
        runner: "static-preview",
        submit: { files: ["src/index.html"] },
        problems: [{ id: "index", title: "HTML を確認する" }],
      }),
      "pages/sub/a.html": "",
    });
    const start = path.join(root, "pages", "sub", "a.html");
    expect(await findTaskRoot(start, [path.dirname(root)])).toBe(root);
    const loaded = await loadTask(root);
    expect(loaded.ok).toBe(true);
    if (!loaded.ok) return;
    expect(loaded.manifest.id).toBe("dev-env-basics/u03-first-page/s01");
    expect(loaded.manifestSha256).toMatch(/^[0-9a-f]{64}$/);
  });

  it("ワークスペースの境界より上は探さない", async () => {
    const root = await makeTask({ ".stella/task.json": "{}", "inner/x.js": "" });
    expect(
      await findTaskRoot(path.join(root, "inner", "x.js"), [path.join(root, "inner")]),
    ).toBeNull();
  });

  it("大きすぎる task.json は読まない", async () => {
    const root = await makeTask({ ".stella/task.json": `{"x":"${"a".repeat(64 * 1024)}"}` });
    expect(await loadTask(root)).toEqual({
      ok: false,
      root,
      errors: [".stella/task.json が大きすぎます (64KB まで)"],
    });
  });

  it("BOM 付きの task.json も読める", async () => {
    const root = await makeTask({});
    await mkdir(path.join(root, ".stella"), { recursive: true });
    const body = JSON.stringify({
      schemaVersion: 1,
      id: "dev-env-basics/u03-first-page/q01",
      title: "BOM",
      kind: "basic",
      runner: "static-preview",
      submit: { files: ["src/index.html"] },
      problems: [{ id: "index", title: "HTML を確認する" }],
    });
    await writeFile(
      path.join(root, ".stella", "task.json"),
      `\uFEFF${body.replace(/,/g, ",\r\n")}`,
    );
    const loaded = await loadTask(root);
    expect(loaded.ok).toBe(true);
    // ハッシュは BOM と改行の違いに左右されない。
    await writeFile(path.join(root, ".stella", "task.json"), body.replace(/,/g, ",\n"));
    const plain = await loadTask(root);
    expect(plain.ok && loaded.ok && plain.manifestSha256 === loaded.manifestSha256).toBe(true);
  });

  it("定義の誤りを返す", async () => {
    const root = await makeTask({ ".stella/task.json": "{ broken" });
    expect(await loadTask(root)).toEqual({
      ok: false,
      root,
      errors: [".stella/task.json が JSON として読めません"],
    });
  });

  it("last-run.json がリンクでも、リンク先を書き換えない", async () => {
    const outside = await makeTask({ "victim.txt": "keep" });
    const root = await makeTask({ ".stella/task.json": "{}" });
    await symlink(path.join(outside, "victim.txt"), path.join(root, ".stella", "last-run.json"));
    const result = await runTask({
      root,
      manifest: manifest({ runner: "ci-deploy", submit: { files: ["x"] }, protected: [] }),
      manifestSha256: "m",
    });
    await saveRunResult(root, result);
    expect(await readFile(path.join(outside, "victim.txt"), "utf8")).toBe("keep");
    const saved = JSON.parse(await readFile(path.join(root, ".stella", "last-run.json"), "utf8"));
    expect(saved.taskId).toBe("javascript-data-basics/u03-filter/q01");
  });

  it("結果と .gitignore を書く", async () => {
    const root = await makeTask({});
    const result = await runTask({
      root,
      manifest: manifest({ runner: "ci-deploy", submit: { files: ["x"] }, protected: [] }),
      manifestSha256: "m",
    });
    await saveRunResult(root, result);
    const saved = JSON.parse(await readFile(path.join(root, ".stella", "last-run.json"), "utf8"));
    expect(saved.taskId).toBe("javascript-data-basics/u03-filter/q01");
    expect(await readFile(path.join(root, ".stella", ".gitignore"), "utf8")).toContain(
      "last-run.json",
    );
  });
});

describe("runTask (TypeScript の手順)", () => {
  it("Node.js が無いと準備で止まり、あとの手順を省く", async () => {
    const root = await makeTask({ "src/greet.ts": 'export const greet = () => "hi";' });
    const task = manifest({
      runner: "ts-test",
      submit: { files: ["src/greet.ts"] },
      protected: ["tests/**"],
      checks: { lint: false, format: false },
    });
    const result = await runTask({
      root,
      manifest: task,
      manifestSha256: "a".repeat(64),
      toolchain: { node: null, npm: null },
    });
    const steps = result.steps.filter((step) => step.id !== "files");
    expect(steps.map((step) => [step.id, step.status])).toEqual([
      ["deps", "error"],
      ["typecheck", "skipped"],
      ["test", "skipped"],
    ]);
    expect(steps[0]?.summary).toBe(
      "Node.js が見つかりません。教材の手順で Node.js を入れてから、VS Code を再起動してください",
    );
    expect(steps[1]?.summary).toBe("前の手順が環境の問題で止まったため省略しました");
    expect(steps[2]?.summary).toBe("前の手順が環境の問題で止まったため省略しました");
    expect(result.outcome).toBe("error");
  });
});

function stepDefinition(needs?: StepDefinition["needs"]): StepDefinition {
  return {
    id: "test",
    label: "テスト (Vitest)",
    ...(needs ? { needs } : {}),
    run: async () => ({ status: "passed", summary: "ok" }),
  };
}

function doneStep(status: RunStepResult["status"]): RunStepResult {
  return { id: "build", label: "ビルド (Next.js)", status, summary: status, durationMs: 0 };
}

describe("unmetNeed", () => {
  it("前提が failed ならその手順を返す", () => {
    const failed = doneStep("failed");
    expect(unmetNeed(stepDefinition(["build"]), [failed])).toBe(failed);
  });

  it("前提が passed・skipped・まだ無いなら返さない", () => {
    const step = stepDefinition(["build"]);
    expect(unmetNeed(step, [doneStep("passed")])).toBeUndefined();
    expect(unmetNeed(step, [doneStep("skipped")])).toBeUndefined();
    expect(unmetNeed(step, [])).toBeUndefined();
  });

  it("needs の無い手順は返さない", () => {
    expect(unmetNeed(stepDefinition(), [doneStep("failed")])).toBeUndefined();
  });
});

describe("importedEditableFiles", () => {
  it.each([
    'import value from "./value";',
    "import value from './value';",
    'export { value } from "./value";',
    "export { value } from './value';",
    'import "./value";',
    "import './value';",
    'const value = import("./value");',
    "const value = import('./value');",
    'const value = require("./value");',
    "const value = require('./value');",
  ])("相対 import の書き方を拾う: %s", async (source) => {
    const root = await makeTask({
      "src/problem.ts": source,
      "src/value.ts": "export const value = 1;\n",
    });
    expect(
      await importedEditableFiles(root, "src/problem.ts", ["src/problem.ts", "src/value.ts"]),
    ).toEqual(["src/value.ts"]);
  });

  it("間接の import をたどり、循環と重複を除いて提出対象だけを並べる", async () => {
    const root = await makeTask({
      "src/problem.ts": [
        'import { value } from "./nested/value";',
        'export { tax } from "./tax.js";',
        'import "../tests/problem.test.ts";',
        'import "./outside";',
        'import "package-name";',
      ].join("\n"),
      "src/nested/value.ts": 'export { tax } from "../tax.js";\n',
      "src/tax.ts": 'import "./problem";\nexport const tax = 1;\n',
      "src/outside.ts": 'import "./unreachable";\n',
      "src/unreachable.ts": "export {};\n",
      "src/package-name.ts": "export {};\n",
      "tests/problem.test.ts": "export {};\n",
    });
    expect(
      await importedEditableFiles(root, "src/problem.ts", [
        "src/tax.ts",
        "src/problem.ts",
        "src/package-name.ts",
        "src/nested/value.ts",
        "src/unreachable.ts",
      ]),
    ).toEqual(["src/nested/value.ts", "src/tax.ts"]);
  });

  it.each<[string, string[], string]>([
    ["./value", ["src/value.tsx", "src/value.ts", "src/value"], "src/value"],
    ["./value", ["src/value/index.ts", "src/value.tsx", "src/value.ts"], "src/value.ts"],
    ["./value", ["src/value/index.ts", "src/value.tsx"], "src/value.tsx"],
    ["./value.js", ["src/value.ts", "src/value.js.tsx", "src/value.js.ts"], "src/value.js.ts"],
    ["./value.js", ["src/value.ts", "src/value.js.tsx"], "src/value.js.tsx"],
    ["./value.js", ["src/value.js/index.ts", "src/value.ts"], "src/value.ts"],
    ["./value", ["src/value/index.ts"], "src/value/index.ts"],
  ])("%s の候補 %j は最初に一致する %s だけを使う", async (specifier, candidates, expected) => {
    const root = await makeTask({
      "src/problem.ts": `import "${specifier}";\n`,
      ...Object.fromEntries(candidates.map((file) => [file, "export {};\n"])),
    });
    expect(
      await importedEditableFiles(root, "src/problem.ts", ["src/problem.ts", ...candidates]),
    ).toEqual([expected]);
  });

  it("import が無いファイルと相対パスでない import は何も返さない", async () => {
    const root = await makeTask({
      "src/problem.ts": "export const value = 1;\n",
      "src/problem.js": 'import "some-package";\n',
      "src/some-package.ts": "export {};\n",
    });
    const editable = ["src/problem.ts", "src/problem.js", "src/some-package.ts"];
    expect(await importedEditableFiles(root, "src/problem.ts", editable)).toEqual([]);
    expect(await importedEditableFiles(root, "src/problem.js", editable)).toEqual([]);
  });

  it("読み取れないファイルは飛ばす", async () => {
    const root = await makeTask({});
    expect(await importedEditableFiles(root, "src/missing.ts", ["src/missing.ts"])).toEqual([]);
  });
});

describe("runTask (問題)", () => {
  const problems = [
    { id: "a", title: "壊れている" },
    { id: "b", title: "通る" },
  ];

  it("一覧に無い ID はプロセスを起動せずにエラーになる", async () => {
    const root = await makeTask({});
    let logged = "";
    const result = await runTask({
      root,
      manifest: manifest({ problems }),
      manifestSha256: "m",
      problem: "nope",
      toolchain: { node: NODE, npm: { file: NODE, prefixArgs: ["missing-npm.cjs"] } },
      log: (text) => {
        logged += text;
      },
    });
    expect(result.outcome).toBe("error");
    expect(result.toolVersions).toEqual({});
    expect(logged).toBe("");
    expect(result).not.toHaveProperty("problemId");
    expect(result.steps).toEqual([
      expect.objectContaining({
        status: "error",
        summary: "問題 nope はこの課題にありません",
      }),
    ]);
  });

  it.each([
    ["http-mock", "ts"],
    ["node-test", "js"],
    ["dom-test", "js"],
  ] as const)("%s は指定した問題のファイルだけを lint・整形・テストする", async (runner, ext) => {
    const root = await makeTask({
      "package.json": JSON.stringify({ name: "task", private: true }),
      "package-lock.json": "{}",
      [`src/a.${ext}`]: "export const a = (((;\n",
      [`src/b.${ext}`]: "export const b = 1;\n",
      [`tests/a.test.${ext}`]: "export {};\n",
      [`tests/b.test.${ext}`]: "export {};\n",
      ...fakePackage(
        "eslint",
        "eslint",
        `
const fs = require("node:fs");
const out = process.argv[process.argv.indexOf("--output-file") + 1];
const files = process.argv.slice(process.argv.indexOf("--output-file") + 2);
fs.writeFileSync("eslint-files.json", JSON.stringify(files));
fs.writeFileSync(out, JSON.stringify(files.map((f) => ({ filePath: require("node:path").resolve(f), messages: [] }))));
`,
      ),
      ...fakePackage("prettier", "prettier", FAKE_PRETTIER),
      ...fakePackage(
        "vitest",
        "vitest",
        `
const fs = require("node:fs");
const out = process.argv.find((a) => a.startsWith("--outputFile=")).slice("--outputFile=".length);
fs.writeFileSync("vitest-args.json", JSON.stringify(process.argv));
fs.writeFileSync(out, JSON.stringify({
  success: true,
  testResults: [{ name: "tests/b.test.${ext}", status: "passed", assertionResults: [
    { ancestorTitles: [], title: "ok", status: "passed", failureMessages: [] }
  ]}]
}));
`,
      ),
    });
    const npmCli = path.join(root, "..", `${path.basename(root)}-npm-cli.cjs`);
    await writeFile(npmCli, FAKE_NPM);
    const task = manifest({
      runner,
      submit: { files: [`src/**/*.${ext}`] },
      protected: ["tests/**"],
      problems,
    });
    const result = await runTask({
      root,
      manifest: task,
      manifestSha256: "m",
      problem: "b",
      toolchain: { node: NODE, npm: { file: NODE, prefixArgs: [npmCli] } },
    });
    expect(result.outcome).toBe("passed");
    expect(result.problemId).toBe("b");
    expect(JSON.parse(await readFile(path.join(root, "eslint-files.json"), "utf8"))).toEqual([
      `./src/b.${ext}`,
    ]);
    expect(JSON.parse(await readFile(path.join(root, "vitest-args.json"), "utf8"))).toContain(
      `./tests/b.test.${ext}`,
    );
    expect(result.files.map((file) => file.path)).toEqual([`src/b.${ext}`]);
    expect(result).not.toHaveProperty("importedFiles");
    expect(result.protected.map((file) => file.path).sort()).toEqual([
      `tests/a.test.${ext}`,
      `tests/b.test.${ext}`,
    ]);
    await saveRunResult(root, result);
    const savedPath = path.join(root, ".stella", "problem-runs", "b.json");
    const saved = JSON.parse(await readFile(savedPath, "utf8"));
    expect(saved.problemId).toBe("b");
    await expect(readFile(path.join(root, ".stella", "last-run.json"), "utf8")).rejects.toThrow();
  });

  it("問題の import 先はハッシュを別に控え、提出ファイルは 1 件のままにする", async () => {
    const { root, npmCli } = await vitestTask(
      "export const f = (v, k) => v.filter((x) => x >= k);\n",
    );
    const imported = {
      "src/price.ts": 'export { tax } from "./tax.js";\n',
      "src/tax.ts": "export const tax = 10;\n",
    };
    await makeFile(root, "src/filter.ts", 'export { tax } from "./price.js";\n');
    await makeFile(root, "tests/filter.test.ts", "export {};\n");
    for (const [file, content] of Object.entries(imported)) await makeFile(root, file, content);
    const result = await runTask({
      root,
      manifest: manifest({
        runner: "http-mock",
        submit: { files: ["src/**/*.ts"] },
        problems: [{ id: "filter", title: "選ぶ" }],
      }),
      manifestSha256: "m",
      problem: "filter",
      toolchain: { node: NODE, npm: { file: NODE, prefixArgs: [npmCli] } },
    });
    expect(result.outcome).toBe("passed");
    expect(result.problemId).toBe("filter");
    expect(result.files.map((file) => file.path)).toEqual(["src/filter.ts"]);
    expect(result.importedFiles).toEqual(
      await Promise.all(
        Object.entries(imported).map(async ([file, content]) => ({
          path: file,
          sha256: await contentHash(Buffer.from(content)),
          bytes: Buffer.byteLength(content),
        })),
      ),
    );
  });
});
