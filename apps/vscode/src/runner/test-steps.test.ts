import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";
import type { ProcessOutcome } from "./process.js";
import { type StepContext, tscOutcome, tscStep, vitestStep } from "./steps.js";

function outcome(overrides: Partial<ProcessOutcome> = {}): ProcessOutcome {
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

const HOME = "C:\\Users\\山田 太郎";
const ROOT = `${HOME}\\web-training\\typescript\\u02\\q01`;

describe("tscOutcome", () => {
  it.each(["TS5058", "TS18003"])("場所のない %s は設定の問題としてパスを伏せる", (code) => {
    const result = tscOutcome(
      outcome({
        exitCode: 1,
        stderr: `error ${code}: ${ROOT}\\tsconfig.json と ${HOME}\\config.json`,
      }),
      ROOT,
      "win32",
      HOME,
    );
    expect(result).toEqual({
      status: "error",
      summary: "型の確認を実行できませんでした (tsconfig.json を確認してください)",
      logTail: `\nerror ${code}: tsconfig.json と ~\\config.json`,
    });
  });

  it("場所のある型エラーは要修正にして、指摘文の絶対パスも伏せる", () => {
    const line = `${ROOT}\\src\\answer.ts(5,22): error TS2322: ${ROOT}\\src\\helper.ts を見てください`;
    expect(tscOutcome(outcome({ exitCode: 2, stdout: line }), ROOT, "win32", HOME)).toEqual({
      status: "failed",
      summary: "型のエラーが 1 件あります。エラーの行を直して保存してください",
      lint: [
        {
          file: "src/answer.ts",
          line: 5,
          column: 22,
          ruleId: "TS2322",
          message: "src\\helper.ts を見てください",
          severity: "error",
        },
      ],
    });
  });

  it("終了コード 0 は合格", () => {
    expect(tscOutcome(outcome(), ROOT, "win32", HOME)).toEqual({
      status: "passed",
      summary: "型の確認が通りました",
    });
  });
});

async function withTool(
  run: (ctx: StepContext, cli: string) => Promise<void>,
  tool: "vitest" | "typescript" = "vitest",
) {
  const root = await mkdtemp(path.join(tmpdir(), "stella-test-step-"));
  try {
    const dir = path.join(root, "node_modules", tool);
    await mkdir(dir, { recursive: true });
    const cli = path.join(dir, "cli.mjs");
    await writeFile(cli, "");
    await writeFile(
      path.join(dir, "package.json"),
      JSON.stringify({ bin: { [tool === "typescript" ? "tsc" : "vitest"]: "cli.mjs" } }),
    );
    const ctx: StepContext = {
      root,
      manifest: {
        schemaVersion: 1,
        problems: [{ id: "main", title: "問題" }],
        id: "stage/unit/task",
        title: "課題",
        kind: "basic",
        runner: "ts-test",
        submit: { files: ["src/**/*.ts"] },
        protected: [],
        checks: { lint: true, format: false },
      },
      platform: process.platform,
      env: {},
      node: process.execPath,
      npm: null,
      submitFiles: [],
      toolVersions: {},
      outputs: {},
      exec: async () => outcome(),
    };
    await run(ctx, cli);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}

it("型の確認はソースを書き換えず、指定した設定で実行する", async () => {
  await withTool(async (ctx, cli) => {
    const exec = vi.fn(ctx.exec);
    expect(await tscStep.run({ ...ctx, exec })).toMatchObject({ status: "passed" });
    expect(exec).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        file: process.execPath,
        args: [cli, "--noEmit", "-p", "tsconfig.json", "--pretty", "false", "--locale", "ja"],
        cwd: ctx.root,
      }),
    );
  }, "typescript");
});

describe("vitestStep", () => {
  function report(
    ctx: StepContext,
    results: { title: string; status: string; failureMessages?: string[] }[],
    processResult: Partial<ProcessOutcome> = {},
    success = true,
  ): StepContext {
    return {
      ...ctx,
      exec: async () => {
        const file = path.join(ctx.root, ".stella", "tmp", "vitest.json");
        await writeFile(
          file,
          JSON.stringify({
            success,
            testResults: [
              { name: path.join(ctx.root, "tests", "q1.test.ts"), assertionResults: results },
            ],
          }),
        );
        return outcome(processResult);
      },
    };
  }

  it("時間切れは無限ループの案内を出す", async () => {
    await withTool(async (ctx) => {
      const result = await vitestStep.run({
        ...ctx,
        exec: async () => outcome({ exitCode: null, timedOut: true, stderr: "still running" }),
      });
      expect(result).toEqual({
        status: "failed",
        summary: "テストが時間内に終わりませんでした。無限ループになっていないか確認してください",
        logTail: "\nstill running",
      });
    });
  });

  it("中断した場合は残っていた合格を使わない", async () => {
    await withTool(async (ctx) => {
      expect(
        await vitestStep.run(
          report(ctx, [{ title: "通る", status: "passed" }], {
            aborted: true,
          }),
        ),
      ).toEqual({ status: "error", summary: "中断しました" });
    });
  });

  it("レポートなしは環境の問題としてログを残す", async () => {
    await withTool(async (ctx) => {
      expect(
        await vitestStep.run({
          ...ctx,
          exec: async () =>
            outcome({
              exitCode: 1,
              stderr: "no report",
            }),
        }),
      ).toEqual({
        status: "error",
        summary: "テストの結果を読めませんでした",
        logTail: "\nno report",
      });
    });
  });

  it("実行中にエラーが出たら、既に通ったテストは結果に残す", async () => {
    await withTool(async (ctx) => {
      expect(
        await vitestStep.run(
          report(
            ctx,
            [{ title: "通る", status: "passed" }],
            {
              exitCode: 1,
              stderr: "unhandled error",
            },
            false,
          ),
        ),
      ).toEqual({
        status: "failed",
        summary: "テストは通りましたが、実行中にエラーが出ました。ログを確認してください",
        tests: [{ name: "通る", status: "passed", file: "tests/q1.test.ts" }],
        logTail: "unhandled error",
      });
    });
  });

  it("終了コード 0 で 0 件はテストが見つからない", async () => {
    await withTool(async (ctx) => {
      expect(await vitestStep.run(report(ctx, []))).toEqual({
        status: "error",
        summary: "テストが見つかりませんでした",
        tests: [],
      });
    });
  });

  it.each([1, 2])("通ったテストが %i 件なら合格し、標準エラー出力は残さない", async (count) => {
    await withTool(async (ctx) => {
      const cases = Array.from({ length: count }, (_, index) => ({
        title: `通る ${index}`,
        status: "passed",
      }));
      expect(await vitestStep.run(report(ctx, cases, { stderr: "debug output" }))).toEqual({
        status: "passed",
        summary: `${count} 件すべて通りました`,
        tests: cases.map(({ title }) => ({
          name: title,
          status: "passed",
          file: "tests/q1.test.ts",
        })),
      });
    });
  });

  it("実行時エラーを含む名前も一般の失敗として保存する", async () => {
    await withTool(async (ctx) => {
      expect(
        await vitestStep.run(
          report(
            ctx,
            [
              {
                title: "RangeError の例",
                status: "failed",
                failureMessages: ["期待値と違います"],
              },
            ],
            { exitCode: 1 },
          ),
        ),
      ).toEqual({
        status: "failed",
        summary: "1 件中 0 件が通りました",
        tests: [
          {
            name: "RangeError の例",
            status: "failed",
            file: "tests/q1.test.ts",
            message: "期待値と違います",
          },
        ],
      });
    });
  });

  it("ホストの起動に失敗したときは起動エラーを返す", async () => {
    await withTool(async (ctx) => {
      expect(
        await vitestStep.run({
          ...ctx,
          exec: async () =>
            outcome({
              exitCode: null,
              spawnError: "ENOENT",
            }),
        }),
      ).toEqual({
        status: "error",
        summary: "テストを起動できませんでした (ENOENT)",
      });
    });
  });

  it("失敗メッセージから課題フォルダーを外す", async () => {
    await withTool(async (ctx) => {
      const result = await vitestStep.run(
        report(
          ctx,
          [
            {
              title: "失敗",
              status: "failed",
              failureMessages: [`at ${path.join(ctx.root, "src", "q1.ts")}`],
            },
          ],
          { exitCode: 1 },
        ),
      );
      expect(result.tests?.[0]?.message).toBe(`at ${path.join("src", "q1.ts")}`);
      expect(JSON.stringify(result)).not.toContain(ctx.root);
    });
  });

  it("失敗があれば、省略を除いた件数で要修正になる", async () => {
    await withTool(async (ctx) => {
      const result = await vitestStep.run(
        report(
          ctx,
          [
            { title: "通る", status: "passed" },
            { title: "失敗", status: "failed" },
            { title: "省略", status: "pending" },
          ],
          { exitCode: 1 },
        ),
      );
      expect(result.status).toBe("failed");
      expect(result.summary).toBe("2 件中 1 件が通りました");
      expect(result.tests?.map(({ status }) => status)).toEqual(["passed", "failed", "skipped"]);
    });
  });
});
