import fs from "node:fs";
import * as fsPromises from "node:fs/promises";
import { access, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import * as runner from "../../../../apps/vscode/src/runner/run-task.js";
import type { GitCheck, TaskManifest } from "../../../shared/src/tasks/manifest.js";
import type { RunResult } from "../../../shared/src/tasks/run-result.js";
import type { TaskSeed } from "../../src/task-content.js";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DependencyPool } from "./task-check-pool.js";
import {
  mutantsFail,
  removeTemporary,
  solutionPasses,
  type RunCheckOptions,
} from "./task-run-check.js";

vi.mock("node:fs/promises", async (importOriginal) => ({
  ...(await importOriginal<typeof import("node:fs/promises")>()),
}));

describe("removeTemporary", () => {
  afterEach(() => vi.restoreAllMocks());

  it("一度使用中になっても rm の再試行で消し、警告を出さない", async () => {
    const root = await mkdtemp(join(tmpdir(), "stella-remove-test-"));
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    // ファイルをロックせず、Node.js の最初の削除だけを使用中にする。
    const rmdir = vi.spyOn(fs, "rmdir").mockImplementationOnce((_path, callback) => {
      callback(Object.assign(new Error("使用中"), { code: "EBUSY" }));
    });
    const remove = vi.fn(rm);
    try {
      await expect(removeTemporary(root, remove)).resolves.toBeUndefined();
      expect(remove).toHaveBeenCalledExactlyOnceWith(root, {
        recursive: true,
        force: true,
        maxRetries: 10,
        retryDelay: 200,
      });
      expect(rmdir).toHaveBeenCalledTimes(2);
      await expect(access(root)).rejects.toMatchObject({ code: "ENOENT" });
      expect(warn).not.toHaveBeenCalled();
    } finally {
      rmdir.mockRestore();
      await rm(root, { recursive: true, force: true });
    }
  });

  it("再試行しても消せなければ、例外にせずパスとコードを一行で警告する", async () => {
    const remove = vi.fn<typeof rm>().mockRejectedValue({ code: "EPERM" });
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    await expect(removeTemporary("temporary", remove)).resolves.toBeUndefined();
    expect(remove).toHaveBeenCalledExactlyOnceWith("temporary", {
      recursive: true,
      force: true,
      maxRetries: 10,
      retryDelay: 200,
    });
    expect(warn).toHaveBeenCalledExactlyOnceWith(
      "一時フォルダーを消せませんでした (検査の結果には影響しない): temporary (EPERM)",
    );
  });
});

describe("片付けに失敗する検査", () => {
  afterEach(() => vi.restoreAllMocks());

  it.each(["passed", "failed", "error", "throw"] as const)(
    "削除の失敗で %s の結果を上書きしない",
    async (outcome) => {
      const task = fixture("node-test");
      const failure = new Error("検査のエラー");
      vi.spyOn(runner, "runTask").mockImplementation(async () => {
        if (outcome === "throw") throw failure;
        return runResult(task.bundle.manifest, outcome);
      });
      const originalRm = fsPromises.rm;
      const remove = vi.spyOn(fsPromises, "rm").mockRejectedValue({ code: "EPERM" });
      const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
      try {
        if (outcome === "failed") {
          task.mutants = { bad: {} };
          await expect(mutantsFail(task)).resolves.toBe(1);
        } else {
          const result = solutionPasses(task, task.bundle.files, "配布ファイル");
          if (outcome === "passed") await expect(result).resolves.toBeUndefined();
          else if (outcome === "throw") await expect(result).rejects.toBe(failure);
          else await expect(result).rejects.toThrow("手元の検査に通りません");
        }
        expect(remove).toHaveBeenCalledTimes(1);
        expect(warn).toHaveBeenCalledTimes(1);
      } finally {
        const paths = remove.mock.calls.map(([path]) => path);
        remove.mockRestore();
        for (const path of paths) await originalRm(path, { recursive: true, force: true });
      }
    },
  );
});

const base64 = (text: string) => Buffer.from(text).toString("base64");

function runResult(manifest: TaskManifest, outcome: RunResult["outcome"]): RunResult {
  return {
    schemaVersion: 1,
    taskId: manifest.id,
    runner: manifest.runner,
    outcome,
    startedAt: "2026-01-01T00:00:00Z",
    durationMs: 0,
    platform: process.platform,
    toolVersions: {},
    steps: [],
    files: [],
    protected: [],
    manifestSha256: "",
  };
}
const checks: GitCheck[] = [
  { type: "learning-folder-root" },
  { type: "local-identity" },
  { type: "committed", paths: ["notes.txt", ".stella/task.json", ".stella/distribution.json"] },
  { type: "commit-count", min: 3 },
  { type: "ignored", path: "node_modules/probe" },
  { type: "ignored", path: ".stella/last-run.json" },
  { type: "ignored", path: "tools/node_modules/.vite/probe" },
];

/** 教材を読まず、配布物と解答例を持つ課題を組み立てる。 */
function fixture(runner: TaskManifest["runner"]): TaskSeed {
  const manifest: TaskManifest = {
    schemaVersion: 1,
    id: "dev-env-basics/u06-git/q01-record",
    title: "記録",
    kind: "basic",
    runner,
    problems: [
      {
        id: "record",
        title: "記録",
        ...(runner === "git-record" || runner === "env-diagnose"
          ? { check: true as const }
          : { folder: true as const }),
      },
    ],
    submit: {
      files: runner === "env-diagnose" || runner === "git-record" ? [] : ["src/record/**"],
    },
    protected: ["tests/**"],
    checks: { lint: false, format: false },
    environment: { id: "diagnose-test@1", git: { min: "1.0.0" } },
  };
  return {
    stageId: "dev-env-basics",
    unitId: "u06-git",
    lessonId: null,
    directory: "unused",
    definition: {
      ...manifest,
      environment: "diagnose-test",
      pattern: "record",
      skills: { uses: [], assesses: [] },
      sources: [],
      estimatedMinutes: 10,
    },
    bundle: {
      manifest,
      contentHash: "",
      files: {
        "notes.txt": base64("starter\n"),
        "tests/record.checks.json": base64(
          JSON.stringify(runner === "git-record" ? checks : { git: { min: "1.0.0" } }),
        ),
        ".stella/task.json": base64(JSON.stringify(manifest)),
        ".stella/distribution.json": base64("{}\n"),
      },
    },
    privateFiles: { "solution/notes.txt": base64("solution\n") },
  };
}

describe("env-diagnose の教材検査", () => {
  it("機械の版を調べる手順を動かさず通る", async () => {
    const task = fixture("env-diagnose");
    const run = vi.fn().mockRejectedValue(new Error("動かしてはいけない"));
    await solutionPasses(task, task.bundle.files, "配布ファイル", { run, env: { PATH: "" } });
    expect(await mutantsFail(task, { run })).toBe(0);
    expect(run).not.toHaveBeenCalled();
  });

  it("submit.files があれば落ちる", async () => {
    const task = fixture("env-diagnose");
    task.bundle.manifest.submit.files = ["notes.txt"];
    await expect(solutionPasses(task, task.bundle.files, "配布ファイル")).rejects.toThrow(
      "submit.files",
    );
  });

  it("誤答があれば両方の入口で落ちる", async () => {
    const task = fixture("env-diagnose");
    task.mutants = { bad: {} };
    await expect(solutionPasses(task, task.bundle.files, "配布ファイル")).rejects.toThrow(
      "誤答は置けません",
    );
    await expect(mutantsFail(task)).rejects.toThrow("誤答は置けません");
  });

  it.each(["missing", "different-id", "no-tools"])(
    "環境定義が不十分なら落ちる: %s",
    async (mode) => {
      const task = fixture("env-diagnose");
      task.bundle.manifest.environment =
        mode === "missing"
          ? undefined
          : {
              id: mode === "different-id" ? "other@1" : "diagnose-test@1",
              ...(mode === "no-tools" ? {} : { git: { min: "1.0.0" } }),
            };
      await expect(solutionPasses(task, task.bundle.files, "配布ファイル")).rejects.toThrow(
        "environments/",
      );
    },
  );
});

describe("git-record の教材検査", () => {
  it("学習フォルダーのルート・local identity・課題のコミット数・共有の gitignore を本物の Git で検査する", async () => {
    const task = fixture("git-record");
    await expect(
      solutionPasses(task, task.bundle.files, "配布ファイル", {
        env: {
          ...process.env,
          GIT_DIR: "missing-repository",
          GIT_CONFIG_GLOBAL: "missing-global-config",
          GIT_CONFIG_COUNT: "invalid",
        },
      }),
    ).resolves.toBeUndefined();
  });

  it.each([
    ["skipCommit", ["committed", "commit-count"]],
    ["skipGitignore", ["ignored"]],
    ["skipIdentity", ["local-identity"]],
  ] as const)("%s の誤答が対応する検査で failed になる", async (key, failingTypes) => {
    const task = fixture("git-record");
    task.mutants = { bad: { ".stella-mutant.json": base64(JSON.stringify({ [key]: true })) } };
    expect(await mutantsFail(task)).toBe(1);
    // 対応する検査を外すと合格するので、別の不備や環境エラーで落ちたのではない。
    task.bundle.files["tests/record.checks.json"] = base64(
      JSON.stringify(
        checks.filter((check) => !(failingTypes as readonly string[]).includes(check.type)),
      ),
    );
    await expect(mutantsFail(task)).rejects.toThrow(/誤答 bad .*落ちません \(passed\)/);
  });

  it("false の指定は準備を省略せず、合格する誤答として検出する", async () => {
    const task = fixture("git-record");
    task.mutants = {
      bad: {
        ".stella-mutant.json": base64(
          JSON.stringify({ skipCommit: false, skipGitignore: false, skipIdentity: false }),
        ),
      },
    };
    await expect(mutantsFail(task)).rejects.toThrow(/誤答 bad .*落ちません \(passed\)/);
  });
});

describe("解答例・誤答のファイル削除", () => {
  it.each(["static-preview"] as const)(
    "%s で上書き後に削除し、file-absent を通す",
    async (runner) => {
      const task = fixture(runner);
      task.bundle.files["src/record/memo.txt"] = base64("starter");
      // 解答例にも同じパスがある場合、上書きより削除が後になる。
      task.privateFiles["solution/src/record/memo.txt"] = base64("solution");
      task.solutionRemoves = ["src/record/memo.txt"];
      task.bundle.files["tests/record.checks.json"] = base64(
        JSON.stringify([
          { type: "file-absent", path: "src/record/memo.txt" },
          { type: "file-contains", path: "src/record/notes.txt", text: "solution" },
        ]),
      );
      task.privateFiles["solution/src/record/notes.txt"] = base64("solution");
      await expect(
        solutionPasses(task, task.bundle.files, "配布ファイル"),
      ).resolves.toBeUndefined();
      // 別の配布一式 (固定した開始点) でも同じ順で適用する。
      await expect(
        solutionPasses(
          task,
          { ...task.bundle.files, "src/record/memo.txt": base64("fixed") },
          "固定した開始点",
        ),
      ).resolves.toBeUndefined();
      task.solutionRemoves = [];
      await expect(solutionPasses(task, task.bundle.files, "配布ファイル")).rejects.toThrow(
        /検査に通りません/,
      );
    },
  );

  it.each(["static-preview"] as const)("%s の誤答を重ねた後にも削除する", async (runner) => {
    const task = fixture(runner);
    task.bundle.files["tests/record.checks.json"] = base64(
      JSON.stringify([{ type: "file-contains", path: "src/record/notes.txt", text: "solution" }]),
    );
    task.privateFiles["solution/src/record/notes.txt"] = base64("solution");
    task.mutants = { removed: { "src/record/notes.txt": base64("solution") } };
    task.mutantRemoves = { removed: ["src/record/notes.txt"] };
    expect(await mutantsFail(task)).toBe(1);
    task.mutantRemoves = {};
    await expect(mutantsFail(task)).rejects.toThrow(/落ちません \(passed\)/);
  });
});

describe("依存の使い回しを渡す検査", () => {
  afterEach(() => vi.restoreAllMocks());

  it("解答例・固定した開始点・誤答を重ねた一式で準備してから実行する", async () => {
    const task = fixture("ts-test");
    const env = { PATH: "test-path" };
    task.bundle.manifest.toolchain = 2;
    task.bundle.manifest.checks.format = true;
    task.bundle.files["package.json"] = base64('{"name":"starter"}');
    task.bundle.files["package-lock.json"] = base64('{"name":"starter-lock"}');
    task.privateFiles["solution/package.json"] = base64('{"name":"solution"}');
    task.solutionRemoves = ["notes.txt"];
    task.mutants = { bad: { "package.json": base64('{"name":"mutant"}') } };
    task.mutantRemoves = { bad: ["package-lock.json"] };
    const roots: string[] = [];
    const populate = vi.fn<NonNullable<RunCheckOptions["deps"]>["populate"]>(
      async (root, files, context) => {
        roots.push(root);
        for (const [name, value] of Object.entries(files)) {
          expect(await readFile(join(root, name))).toEqual(Buffer.from(value, "base64"));
        }
        expect(files["notes.txt"]).toBeUndefined();
        expect(context.manifest).toBe(task.bundle.manifest);
        expect(context.env).toBe(env);
        expect(context.sharedTools).toBeDefined();
        await mkdir(join(root, ".stella"), { recursive: true });
        await writeFile(join(root, ".stella/deps.json"), "prepared");
      },
    );
    const run = vi.spyOn(runner, "runTask").mockImplementation(async (options) => {
      expect(await readFile(join(options.root, ".stella/deps.json"), "utf8")).toBe("prepared");
      const preparation = populate.mock.calls.find(([root]) => root === options.root);
      expect(options.env).toBe(preparation?.[2].env);
      expect(options.sharedTools).toBe(preparation?.[2].sharedTools);
      expect(options.manifestSha256).toBe("");
      const pkg = await readFile(join(options.root, "package.json"), "utf8");
      return runResult(options.manifest, pkg.includes("mutant") ? "failed" : "passed");
    });
    const options = { env, deps: { populate } };
    await solutionPasses(task, task.bundle.files, "配布ファイル", options);
    await solutionPasses(
      task,
      {
        ...task.bundle.files,
        "package-lock.json": base64('{"name":"fixed-lock"}'),
      },
      "固定した開始点",
      options,
    );
    expect(await mutantsFail(task, options)).toBe(1);
    expect(populate.mock.calls.map(([, files]) => files["package.json"])).toEqual([
      base64('{"name":"solution"}'),
      base64('{"name":"solution"}'),
      base64('{"name":"mutant"}'),
    ]);
    expect(populate.mock.calls.map(([, files]) => files["package-lock.json"])).toEqual([
      base64('{"name":"starter-lock"}'),
      base64('{"name":"fixed-lock"}'),
      undefined,
    ]);
    expect(run).toHaveBeenCalledTimes(3);
    for (const root of roots) await expect(access(root)).rejects.toThrow();
  });

  it("run を渡したときはプールも手元の runner も呼ばない", async () => {
    const task = fixture("node-test");
    const populate = vi.fn();
    const local = vi.spyOn(runner, "runTask");
    const run = vi.fn().mockResolvedValue(runResult(task.bundle.manifest, "passed"));
    await solutionPasses(task, task.bundle.files, "配布ファイル", { run, deps: { populate } });
    expect(run).toHaveBeenCalledWith(task.bundle.manifest, {
      ...task.bundle.files,
      "notes.txt": base64("solution\n"),
    });
    expect(populate).not.toHaveBeenCalled();
    expect(local).not.toHaveBeenCalled();
  });

  it("deps が無ければ準備済みの印を置かず、そのまま runTask を呼ぶ", async () => {
    const task = fixture("node-test");
    const run = vi.spyOn(runner, "runTask").mockImplementation(async (options) => {
      await expect(access(join(options.root, ".stella/deps.json"))).rejects.toThrow();
      return runResult(options.manifest, "passed");
    });
    await solutionPasses(task, task.bundle.files, "配布ファイル");
    expect(run).toHaveBeenCalledTimes(1);
  });

  it("プールの準備に失敗しても runTask に準備させ、従来のエラーを報告する", async () => {
    const task = fixture("node-test");
    task.bundle.files["package.json"] = base64("{}");
    task.bundle.files["package-lock.json"] = base64("{}");
    const prepare = vi
      .fn<typeof runner.prepareTaskDependencies>()
      .mockResolvedValue([
        { id: "deps", label: "依存", status: "error", summary: "プールの失敗", durationMs: 0 },
      ]);
    const deps = new DependencyPool(prepare);
    const run = vi.spyOn(runner, "runTask").mockImplementation(async (options) => {
      await expect(access(join(options.root, ".stella/deps.json"))).rejects.toThrow();
      return {
        ...runResult(options.manifest, "error"),
        steps: [
          {
            id: "deps",
            label: "依存",
            status: "error",
            summary: "通常の準備の失敗",
            durationMs: 0,
          },
        ],
      };
    });
    try {
      await expect(
        solutionPasses(task, task.bundle.files, "配布ファイル", { deps }),
      ).rejects.toThrow("通常の準備の失敗");
      expect(run).toHaveBeenCalledTimes(1);
      expect(prepare).toHaveBeenCalledTimes(1);
    } finally {
      await deps.dispose();
    }
  });
});
