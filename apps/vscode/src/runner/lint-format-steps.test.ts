import { existsSync, readFileSync } from "node:fs";
import { mkdir, mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import type { TaskManifest } from "@stella/shared/tasks/manifest";
import { afterEach, describe, expect, it, vi } from "vitest";
import { buildPlan } from "./plans.js";
import type { ProcessOutcome } from "./process.js";
import {
  bunFormatStep,
  formatSourceText,
  formatStep,
  oxlintStep,
  requiredPackages,
  type StepContext,
} from "./steps.js";

const legacy: TaskManifest = {
  schemaVersion: 1,
  problems: [{ id: "main", title: "問題" }],
  id: "typescript-basics/u01/q01",
  title: "型を付ける",
  kind: "basic",
  runner: "ts-test",
  submit: { files: ["src/**/*.ts"] },
  protected: [],
  checks: { lint: true, format: true },
};
const current: TaskManifest = { ...legacy, toolchain: 2 };

function fixture(name: string): string {
  return readFileSync(new URL(`./__fixtures__/${name}`, import.meta.url), "utf8");
}

const roots: string[] = [];

afterEach(async () => {
  await Promise.all(roots.splice(0).map((root) => rm(root, { recursive: true, force: true })));
});

function processOutcome(overrides: Partial<ProcessOutcome>): ProcessOutcome {
  return {
    exitCode: 0,
    stdout: "",
    stderr: "",
    truncated: false,
    timedOut: false,
    aborted: false,
    durationMs: 0,
    ...overrides,
  };
}

async function context(outcome: Partial<ProcessOutcome> = {}) {
  const root = await mkdtemp(path.join(tmpdir(), "stella-lint-format-"));
  roots.push(root);
  const exec = vi.fn<StepContext["exec"]>().mockResolvedValue(processOutcome(outcome));
  const ctx: StepContext = {
    root,
    manifest: current,
    platform: process.platform,
    env: {},
    node: process.execPath,
    npm: null,
    submitFiles: ["src/a.ts", "src/b.ts", "README.md"],
    outputs: {},
    toolVersions: {},
    exec,
  };
  return { ctx, exec };
}

async function installBin(root: string, name: string, bin: string): Promise<string> {
  const dir = path.join(root, "node_modules", name);
  const file = path.join(dir, bin);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(path.join(dir, "package.json"), JSON.stringify({ bin: { [name]: bin } }));
  await writeFile(file, "");
  return file;
}

describe("lint・整形の道具の選択", () => {
  it("toolchain が無い課題は ESLint・Prettier を使う", () => {
    expect(
      buildPlan(legacy)
        .slice(1, 3)
        .map(({ id, label }) => [id, label]),
    ).toEqual([
      ["lint", "lint (ESLint)"],
      ["format", "整形 (Prettier)"],
    ]);
    expect(requiredPackages(legacy)).toEqual([
      "vitest",
      "typescript",
      "typescript-eslint",
      "eslint",
      "prettier",
    ]);
  });

  it("古い課題では ESLint の結果ファイルと Prettier の一覧を読む", async () => {
    const { ctx, exec } = await context();
    ctx.manifest = legacy;
    ctx.submitFiles = ["src/filter.js"];
    const eslint = await installBin(ctx.root, "eslint", "bin/eslint.js");
    const prettier = await installBin(ctx.root, "prettier", "bin/prettier.cjs");
    exec
      .mockImplementationOnce(async ({ args }) => {
        const output = args[args.indexOf("--output-file") + 1];
        await writeFile(
          output,
          fixture("eslint.json").replace("/work/task", ctx.root.split(path.sep).join("/")),
        );
        return processOutcome({ exitCode: 1 });
      })
      .mockResolvedValueOnce(processOutcome({ exitCode: 1, stdout: "src/filter.js\n" }));
    const plan = buildPlan(legacy);

    expect(await plan.find(({ id }) => id === "lint")?.run(ctx)).toMatchObject({
      status: "failed",
      lint: [{ file: "src/filter.js", ruleId: "no-unused-vars" }],
    });
    expect(await plan.find(({ id }) => id === "format")?.run(ctx)).toMatchObject({
      status: "failed",
      files: ["src/filter.js"],
    });
    expect(exec.mock.calls.map(([spec]) => [spec.file, spec.args])).toEqual([
      [
        process.execPath,
        [
          eslint,
          "--format",
          "json",
          "--output-file",
          path.join(ctx.root, ".stella", "tmp", "eslint.json"),
          "./src/filter.js",
        ],
      ],
      [process.execPath, [prettier, "--list-different", "--ignore-unknown", "./src/filter.js"]],
    ]);
  });

  it("toolchain 2 は lint と整形の道具を切り替える", () => {
    expect(buildPlan(current).map(({ id }) => id)).toEqual([
      "deps",
      "lint",
      "format",
      "typecheck",
      "test",
    ]);
    expect(
      buildPlan(current)
        .slice(1, 3)
        .map(({ label }) => label),
    ).toEqual(["lint (oxlint)", "整形 (bun fmt)"]);
    expect(requiredPackages(current)).toEqual([
      "vitest",
      "typescript",
      "oxlint-tsgolint",
      "oxlint",
    ]);
    expect(requiredPackages({ ...current, runner: "node-test" })).toEqual(["vitest", "oxlint"]);
    expect(requiredPackages({ ...current, checks: { lint: true, format: false } })).toEqual([
      "vitest",
      "typescript",
      "oxlint-tsgolint",
      "oxlint",
    ]);
    expect(
      requiredPackages({ ...current, runner: "node-test", checks: { lint: false, format: true } }),
    ).toEqual(["vitest"]);
  });
});

describe("oxlint の手順", () => {
  it("指定した問題だけを型つきで確認し、コメントの指摘を JSON の診断に足す", async () => {
    const { ctx, exec } = await context({ exitCode: 1, stdout: fixture("oxlint.json") });
    const bin = await installBin(ctx.root, "oxlint", "bin/oxlint");
    const tsgolint = await installBin(
      ctx.root,
      `@oxlint-tsgolint/${ctx.platform}-${process.arch}`,
      ctx.platform === "win32" ? "tsgolint.exe" : "tsgolint",
    );
    await writeFile(path.join(ctx.root, ".oxlintrc.json"), "{}");
    await mkdir(path.join(ctx.root, "src"));
    await writeFile(path.join(ctx.root, "src/a.ts"), "// oxlint-disable\n");
    ctx.problem = { id: "a", source: "src/a.ts", test: "tests/a.test.ts" };

    expect(await oxlintStep.run(ctx)).toMatchObject({
      status: "failed",
      summary: "エラー 3 件・警告 1 件",
      lint: expect.arrayContaining([
        expect.objectContaining({ file: "src/a.ts", ruleId: "stella/no-inline-config" }),
      ]),
    });
    expect(exec).toHaveBeenCalledExactlyOnceWith({
      file: process.execPath,
      args: [
        bin,
        "-c",
        ".oxlintrc.json",
        "-f",
        "json",
        "--type-aware",
        "--tsconfig",
        ".stella/tmp/tsconfig.problem.json",
        "./src/a.ts",
      ],
      env: { OXLINT_TSGOLINT_PATH: await realpath(tsgolint) },
      cwd: ctx.root,
      timeoutMs: expect.any(Number),
    });
    expect(
      JSON.parse(readFileSync(path.join(ctx.root, ".stella/tmp/tsconfig.problem.json"), "utf8")),
    ).toEqual({
      extends: "../../tsconfig.json",
      include: [],
      files: ["../../src/a.ts", "../../tests/a.test.ts"],
    });
  });

  it("問題の指定がない TypeScript の課題では tsconfig を指定しない", async () => {
    const { ctx, exec } = await context({ stdout: '{"diagnostics":[]}' });
    const bin = await installBin(ctx.root, "oxlint", "bin/oxlint");
    await installBin(
      ctx.root,
      `@oxlint-tsgolint/${ctx.platform}-${process.arch}`,
      ctx.platform === "win32" ? "tsgolint.exe" : "tsgolint",
    );
    await writeFile(path.join(ctx.root, ".oxlintrc.json"), "{}");
    await mkdir(path.join(ctx.root, "src"));
    await writeFile(path.join(ctx.root, "src/a.ts"), "");
    await writeFile(path.join(ctx.root, "src/b.ts"), "");

    expect(await oxlintStep.run(ctx)).toMatchObject({ status: "passed" });
    expect(exec.mock.calls[0]?.[0].args).toEqual([
      bin,
      "-c",
      ".oxlintrc.json",
      "-f",
      "json",
      "--type-aware",
      "./src/a.ts",
      "./src/b.ts",
    ]);
    expect(existsSync(path.join(ctx.root, ".stella/tmp/tsconfig.problem.json"))).toBe(false);
  });

  it.each([
    [0, '{"diagnostics":[]}', "passed", "違反はありません"],
    [0, "JSON ではありません", "error", "oxlint の結果を読めませんでした"],
    [
      2,
      '{"diagnostics":[]}',
      "error",
      "oxlint を実行できませんでした (設定ファイルを確認してください)",
    ],
  ])("Node の課題で終了コード %i と出力 %s を読む", async (exitCode, stdout, status, summary) => {
    const { ctx, exec } = await context({ exitCode, stdout });
    const bin = await installBin(ctx.root, "oxlint", "bin/oxlint");
    await writeFile(path.join(ctx.root, ".oxlintrc.json"), "{}");
    await mkdir(path.join(ctx.root, "src"));
    await writeFile(path.join(ctx.root, "src/a.ts"), "");
    ctx.manifest = { ...current, runner: "node-test" };
    ctx.submitFiles = ["src/a.ts", "README.md"];

    expect(await oxlintStep.run(ctx)).toMatchObject({ status, summary });
    expect(exec.mock.calls[0]?.[0].args).toEqual([
      bin,
      "-c",
      ".oxlintrc.json",
      "-f",
      "json",
      "./src/a.ts",
    ]);
  });

  it("設定ファイルが無ければ配布ファイルの不足を案内する", async () => {
    const { ctx, exec } = await context();
    expect(await oxlintStep.run(ctx)).toEqual({
      status: "error",
      summary: ".oxlintrc.json がありません。課題の配布ファイルが足りません",
    });
    expect(exec).not.toHaveBeenCalled();
  });
});

describe("bun fmt の手順", () => {
  it.each([
    [{ exitCode: 0 }, { status: "passed", summary: "整形済みです" }],
    [
      { exitCode: 2, stderr: fixture("bun-fmt-syntax-error.txt") },
      { status: "failed", summary: expect.stringContaining("構文の誤りがあるため") },
    ],
    [
      { exitCode: 2, stderr: "error: formatter configuration is invalid" },
      { status: "error", summary: "bun fmt を実行できませんでした" },
    ],
  ])("成功と道具の失敗は終了結果 %j を読む", async (outcome, expected) => {
    const { ctx, exec } = await context(outcome);
    const bin = path.join(path.dirname(ctx.root), "stella-tools", "bun");
    ctx.prepareBun = vi.fn().mockResolvedValue(bin);
    expect(await bunFormatStep.run(ctx)).toMatchObject(expected);
    expect(exec).toHaveBeenCalledExactlyOnceWith({
      file: bin,
      args: [
        "fmt",
        "--list-different",
        "--ignore-unknown",
        "--no-script",
        "./src/a.ts",
        "./src/b.ts",
        "./README.md",
      ],
      cwd: ctx.root,
      timeoutMs: expect.any(Number),
    });
  });

  it("整形が必要なときは一覧を読み、stdin で整形して行の指摘を付ける", async () => {
    const { ctx, exec } = await context();
    const bin = path.join(path.dirname(ctx.root), "stella-tools", "bun");
    ctx.prepareBun = vi.fn().mockResolvedValue(bin);
    await mkdir(path.join(ctx.root, "src"));
    await writeFile(path.join(ctx.root, "src/a.ts"), "if (response.ok ) {\n");
    exec
      .mockResolvedValueOnce(
        processOutcome({
          exitCode: 1,
          stdout: "./src/a.ts\r\n[a].ts\n a.ts\n",
        }),
      )
      .mockResolvedValueOnce(processOutcome({ stdout: "if (response.ok) {\n" }));

    expect(await bunFormatStep.run(ctx)).toMatchObject({
      status: "failed",
      files: ["src/a.ts", "[a].ts", " a.ts"],
      summary:
        "整形が必要なファイルが 3 件あります。「整形して直す」を押すと、確認と同じ道具で直せます",
      lint: [
        expect.objectContaining({
          file: "src/a.ts",
          ruleId: "format/other",
          message: "整形後: if (response.ok) {",
        }),
      ],
    });
    expect(exec.mock.calls.map(([spec]) => spec)).toEqual([
      {
        file: bin,
        args: [
          "fmt",
          "--list-different",
          "--ignore-unknown",
          "--no-script",
          "./src/a.ts",
          "./src/b.ts",
          "./README.md",
        ],
        cwd: ctx.root,
        timeoutMs: expect.any(Number),
      },
      {
        file: bin,
        args: ["fmt", "--stdin-filepath=src/a.ts", "--no-script"],
        cwd: ctx.root,
        timeoutMs: expect.any(Number),
        input: "if (response.ok ) {\n",
        quiet: true,
      },
    ]);
  });

  it("stdin の整形に失敗しても要修正のままで、ファイル一覧は残す", async () => {
    const { ctx, exec } = await context();
    const bin = path.join(path.dirname(ctx.root), "stella-tools", "bun");
    ctx.prepareBun = vi.fn().mockResolvedValue(bin);
    await mkdir(path.join(ctx.root, "src"));
    await writeFile(path.join(ctx.root, "src/a.ts"), "if (response.ok ) {\n");
    exec
      .mockResolvedValueOnce(processOutcome({ exitCode: 1, stdout: "src/a.ts\n" }))
      .mockResolvedValueOnce(processOutcome({ exitCode: 2, stderr: "error: Unexpected" }));

    const outcome = await bunFormatStep.run(ctx);
    expect(outcome).toMatchObject({
      status: "failed",
      files: ["src/a.ts"],
      summary: expect.stringContaining("1 件"),
    });
    expect(outcome.lint).toBeUndefined();
  });

  it("共有の道具を準備できないときは課題の bun を使わず、環境の問題にする", async () => {
    const { ctx, exec } = await context();
    await installBin(ctx.root, "bun", "bin/bun.exe");
    ctx.prepareBun = vi.fn().mockResolvedValue(null);
    expect(await bunFormatStep.run(ctx)).toEqual({
      status: "error",
      summary: "整形の道具 (bun) を準備できませんでした。ネットワークの接続を確認してください",
    });
    expect(exec).not.toHaveBeenCalled();
  });

  it("構文エラーのログに課題フォルダーの絶対パスを残さない", async () => {
    const { ctx, exec } = await context();
    ctx.prepareBun = vi.fn().mockResolvedValue("/shared/bun");
    exec.mockResolvedValueOnce(
      processOutcome({
        exitCode: 2,
        stderr: `error: Unexpected token\n    at ${path.join(ctx.root, "src", "a.ts")}:1:7`,
      }),
    );
    const outcome = await bunFormatStep.run(ctx);
    expect(outcome.status).toBe("failed");
    expect(outcome.logTail).not.toContain(ctx.root);
  });
});

describe("Prettier の手順", () => {
  it("整形が必要なときは stdin で整形して行の指摘を付ける", async () => {
    const { ctx, exec } = await context();
    ctx.manifest = legacy;
    ctx.submitFiles = ["src/a.ts"];
    const prettier = await installBin(ctx.root, "prettier", "bin/prettier.cjs");
    await mkdir(path.join(ctx.root, "src"));
    await writeFile(path.join(ctx.root, "src/a.ts"), "if (response.ok ) {\n");
    exec
      .mockResolvedValueOnce(processOutcome({ exitCode: 1, stdout: "src/a.ts\n" }))
      .mockResolvedValueOnce(processOutcome({ stdout: "if (response.ok) {\n" }));

    expect(await formatStep.run(ctx)).toMatchObject({
      status: "failed",
      files: ["src/a.ts"],
      summary:
        "整形が必要なファイルが 1 件あります。「整形して直す」を押すと、確認と同じ道具で直せます",
      lint: [
        expect.objectContaining({
          file: "src/a.ts",
          ruleId: "format/other",
          message: "整形後: if (response.ok) {",
        }),
      ],
    });
    expect(exec.mock.calls.map(([spec]) => spec)).toEqual([
      {
        file: process.execPath,
        args: [prettier, "--list-different", "--ignore-unknown", "./src/a.ts"],
        cwd: ctx.root,
        timeoutMs: expect.any(Number),
      },
      {
        file: process.execPath,
        args: [prettier, "--stdin-filepath=src/a.ts"],
        cwd: ctx.root,
        timeoutMs: expect.any(Number),
        input: "if (response.ok ) {\n",
        quiet: true,
      },
    ]);
  });

  it("stdin の整形に失敗しても要修正のままで、ファイル一覧は残す", async () => {
    const { ctx, exec } = await context();
    ctx.manifest = legacy;
    ctx.submitFiles = ["src/a.ts"];
    await installBin(ctx.root, "prettier", "bin/prettier.cjs");
    await mkdir(path.join(ctx.root, "src"));
    await writeFile(path.join(ctx.root, "src/a.ts"), "if (response.ok ) {\n");
    exec
      .mockResolvedValueOnce(processOutcome({ exitCode: 1, stdout: "src/a.ts\n" }))
      .mockResolvedValueOnce(
        processOutcome({
          exitCode: 2,
          stderr: "SyntaxError: Unexpected token",
        }),
      );

    const outcome = await formatStep.run(ctx);
    expect(outcome).toMatchObject({
      status: "failed",
      files: ["src/a.ts"],
      summary: expect.stringContaining("1 件"),
    });
    expect(outcome.lint).toBeUndefined();
  });
});

describe("formatSourceText", () => {
  it("出力が切り詰められたときは、整形後のソースをログに載せずに失敗にする", async () => {
    const { ctx } = await context({
      exitCode: 0,
      stdout: "export const SECRET_BODY = 1;\n",
      truncated: true,
    });
    ctx.prepareBun = async () => process.execPath;
    const result = await formatSourceText(ctx, "src/a.ts", "export const SECRET_BODY = 1  ;\n");
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.outcome.summary).toBe(
      "整形後のファイルが大きすぎるため、bun fmt の結果を使えません",
    );
    expect(result.outcome.logTail).toBeUndefined();
  });
});
