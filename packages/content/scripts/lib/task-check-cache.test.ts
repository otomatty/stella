import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import type { TaskManifest } from "../../../shared/src/tasks/manifest.js";
import type { TaskSeed } from "../../src/task-content.js";
import {
  directoryFingerprint,
  taskCheckCacheInput,
  taskCheckCacheKey,
  type TaskCheckCacheInput,
} from "./task-check-cache.js";

const base: TaskCheckCacheInput = {
  manifest: {
    schemaVersion: 1,
    id: "stage/unit/task",
    title: "課題",
    kind: "basic",
    runner: "ts-test",
    problems: [
      { id: "q01", title: "問1" },
      { id: "q02", title: "問2" },
    ],
    submit: { files: ["src/*.ts"] },
    protected: ["tests/*.ts"],
    checks: { lint: false, format: false },
  },
  files: { "src/a.ts": "YQ==", "README.md": "YQ==", ".stella/task.json": "e30=" },
  solution: { "solution/src/a.ts": "Yg==" },
  mutants: { m1: { "src/a.ts": "Yw==" } },
  toolFingerprint: "tool",
};

function seed(): TaskSeed {
  return {
    stageId: "stage",
    unitId: "unit",
    lessonId: null,
    directory: "unused",
    definition: {
      ...base.manifest,
      environment: "node",
      pattern: "test",
      skills: { uses: [], assesses: [] },
      sources: [],
      estimatedMinutes: 10,
    },
    bundle: { manifest: base.manifest, files: base.files, contentHash: "ab" },
    privateFiles: base.solution,
    mutants: base.mutants,
  };
}

describe("taskCheckCacheKey", () => {
  const ignored: [string, Partial<TaskManifest>][] = [
    ["title", { title: "別の題" }],
    ["kind", { kind: "debug" }],
    ["problemSteps", { problemSteps: true }],
    ["references", { references: [] }],
    [
      "problems[].title",
      { problems: base.manifest.problems?.map((problem) => ({ ...problem, title: "別の題" })) },
    ],
    [
      "problems[].after",
      { problems: base.manifest.problems?.map((problem) => ({ ...problem, after: "video" })) },
    ],
  ];
  it.each(ignored)("表示用の %s は鍵に入れない", (_name, change) => {
    expect(taskCheckCacheKey({ ...base, manifest: { ...base.manifest, ...change } })).toBe(
      taskCheckCacheKey(base),
    );
  });

  it("問題文に挿入した図の変更だけなら実行を省ける。テスト用の画像は鍵に入れる", () => {
    const task = seed();
    const before = taskCheckCacheKey(taskCheckCacheInput(task, "tool"));
    const sha256 = "a".repeat(64);
    task.bundle.manifest = {
      ...task.bundle.manifest,
      problems: task.bundle.manifest.problems.map((item) => ({
        ...item,
        figures: [{ sha256, offset: 0, alt: "注文が2件" }],
      })),
    };
    task.bundle.files = { ...task.bundle.files, [`problem-media/${sha256}.png`]: "YQ==" };
    expect(taskCheckCacheKey(taskCheckCacheInput(task, "tool"))).toBe(before);
    task.bundle.files["tests/table.png"] = "YQ==";
    expect(taskCheckCacheKey(taskCheckCacheInput(task, "tool"))).not.toBe(before);
  });

  it("contentHash と .stella/task.json のバイト列は鍵に入れない", () => {
    const task = seed();
    const key = taskCheckCacheKey(taskCheckCacheInput(task, "tool"));
    task.bundle = {
      ...task.bundle,
      contentHash: "cd",
      files: { ...task.bundle.files, ".stella/task.json": "bmV3" },
    };
    expect(taskCheckCacheKey(taskCheckCacheInput(task, "tool"))).toBe(key);
  });

  const runtime: [string, Partial<TaskManifest>][] = [
    ["id", { id: "stage/unit/other" }],
    ["runner", { runner: "node-test" }],
    ["checks.lint", { checks: { lint: true, format: false } }],
    ["checks.format", { checks: { lint: false, format: true } }],
    ["toolchain", { toolchain: 2 }],
    ["submit", { submit: { files: ["src/b.ts"] } }],
    ["protected", { protected: ["tests/b.ts"] }],
    ["environment", { environment: { id: "node@1", node: { min: "22.0.0" } } }],
    [
      "problems[].id",
      {
        problems: [
          { id: "q03", title: "問1" },
          { id: "q02", title: "問2" },
        ],
      },
    ],
    [
      "problems の追加",
      { problems: [...(base.manifest.problems ?? []), { id: "q03", title: "問3" }] },
    ],
    ["problems の並び", { problems: [...(base.manifest.problems ?? [])].reverse() }],
  ];
  it.each(runtime)("実行に使う %s が変わると鍵が変わる", (_name, change) => {
    expect(taskCheckCacheKey({ ...base, manifest: { ...base.manifest, ...change } })).not.toBe(
      taskCheckCacheKey(base),
    );
  });

  it("未知の項目は manifest と problems の両方で鍵に残す", () => {
    const manifest = { ...base.manifest, futureCheck: true };
    expect(taskCheckCacheKey({ ...base, manifest })).not.toBe(taskCheckCacheKey(base));
    const problems = base.manifest.problems?.map((problem) => ({ ...problem, futureCheck: true }));
    expect(taskCheckCacheKey({ ...base, manifest: { ...base.manifest, problems } })).not.toBe(
      taskCheckCacheKey(base),
    );
  });

  const changes: [string, Partial<TaskCheckCacheInput>][] = [
    ["配布ファイル", { files: { ...base.files, "src/a.ts": "eA==" } }],
    ["README.md", { files: { ...base.files, "README.md": "eA==" } }],
    ["解答例", { solution: { "solution/src/a.ts": "eA==" } }],
    ["解答例の削除指定", { solutionRemoves: ["src/a.ts"] }],
    ["誤答", { mutants: { m1: { "src/a.ts": "eQ==" } } }],
    ["誤答の削除指定", { mutantRemoves: { m1: ["src/a.ts"] } }],
    ["環境定義", { environment: "other" }],
    ["道具", { toolFingerprint: "other" }],
  ];
  it.each(changes)("%s が変わると鍵が変わる", (_name, change) => {
    expect(taskCheckCacheKey({ ...base, ...change })).not.toBe(taskCheckCacheKey(base));
  });

  it("教材の削除指定と definition.environment を取り込む", () => {
    for (const change of [
      { solutionRemoves: ["src/a.ts"] },
      { mutantRemoves: { m1: ["src/a.ts"] } },
      { definition: { ...seed().definition, environment: "other" } },
    ]) {
      const task = seed();
      expect(taskCheckCacheKey(taskCheckCacheInput({ ...task, ...change }, "tool"))).not.toBe(
        taskCheckCacheKey(taskCheckCacheInput(task, "tool")),
      );
    }
  });

  it("同じ中身は同じ鍵、未指定の削除指定は空として扱う", () => {
    const key = taskCheckCacheKey(base);
    expect(taskCheckCacheKey({ ...base })).toBe(key);
    expect(taskCheckCacheKey({ ...base, solutionRemoves: [], mutantRemoves: {} })).toBe(key);
    expect(taskCheckCacheKey({ ...base, mutants: undefined })).not.toBe(key);
    expect(key).toMatch(/^[a-f0-9]{64}$/);
  });

  it("キーの並びが違っても同じ鍵", () => {
    const a = taskCheckCacheKey({
      ...base,
      solution: { z: "9", a: "8" },
    });
    const b = taskCheckCacheKey({
      ...base,
      solution: { a: "8", z: "9" },
      manifest: { ...base.manifest, checks: { format: false, lint: false } },
    });
    expect(a).toBe(b);
  });
});

describe("directoryFingerprint", () => {
  const roots: string[] = [];
  afterEach(() => {
    for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
  });

  it("ファイルの中身が変わると指紋が変わる", () => {
    const root = mkdtempSync(join(tmpdir(), "stella-tool-fp-"));
    roots.push(root);
    const dir = join(root, "runner");
    mkdirSync(dir);
    writeFileSync(join(dir, "a.ts"), "export const n = 1;\n");
    const same = directoryFingerprint([{ root: dir, base: root }]);
    expect(directoryFingerprint([{ root: dir, base: root }])).toBe(same);
    expect(directoryFingerprint([{ root: join(dir, "a.ts"), base: root }])).toBe(same);
    writeFileSync(join(dir, "a.ts"), "export const n = 2;\n");
    expect(directoryFingerprint([{ root: dir, base: root }])).not.toBe(same);
    expect(directoryFingerprint([{ root: join(dir, "a.ts"), base: root }])).not.toBe(same);
  });
});
