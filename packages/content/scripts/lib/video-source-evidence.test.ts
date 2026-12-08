import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { expect, it, vi } from "vitest";
import { motionText, videoSourceEvidence } from "./video-source-evidence.js";
import { checkVideoSources } from "../check-video.js";
import { storyboardAssets } from "./storyboard-assets.js";
import { readSourceRegistry } from "../../src/source-references.js";
import { emptyQuoteChecks } from "../../src/video-sources.js";
import { parseStoryboard, type VideoStoryboard } from "../../src/video-storyboard.js";

const fsReads = vi.hoisted(() => ({ utf8: [] as string[] }));
vi.mock("node:fs", async (importOriginal) => {
  const actual = await importOriginal<typeof import("node:fs")>();
  const readFileSync = ((file: Parameters<typeof actual.readFileSync>[0], options?: unknown) => {
    if (options === "utf8") fsReads.utf8.push(String(file));
    return actual.readFileSync(file, options as Parameters<typeof actual.readFileSync>[1]);
  }) as typeof actual.readFileSync;
  return { ...actual, readFileSync };
});

it("JSXと選択肢の文字列を読み、importやコメントは文字に数えない", () => {
  expect(
    motionText(
      'import { X } from "ignored"; /* "comment" */ const options = ["選択肢A"]; const C = () => <div>本文<span>{options[0]}</span></div>;',
    ),
  ).toEqual(["選択肢A", "本文"]);
});

it("組み込み motion に sources を足しても証拠収集と video:check が通る", () => {
  const root = resolve(import.meta.dirname, "../..");
  const file =
    "stages/devlab-ts-ch01/modules/u01-let-const/l1-let-const/t1-read-problem/video.json";
  const raw = JSON.parse(readFileSync(join(root, file), "utf8"));
  const registry = readSourceRegistry(root);
  const ref = registry.keys().next().value;
  for (const scene of raw.scenes) scene.sources = [{ ref, quote: "引用の見本です。" }];
  const topic = resolve(root, file, "..");
  const assets = storyboardAssets(root, topic, raw);
  const parsed = parseStoryboard(raw, assets.context);
  expect(parsed.issues.filter((i) => i.level === "error")).toEqual([]);
  if (!parsed.storyboard) throw new Error("絵コンテを読めません");
  expect(
    parsed.storyboard.scenes.some((s) => s.kind === "motion" && s.motion === "vending-change"),
  ).toBe(true);
  const evidence = videoSourceEvidence(root, topic, parsed.storyboard);
  expect(
    Object.values(evidence).every((e) => Object.keys(e.motionSources ?? {}).length === 0),
  ).toBe(true);
  expect(
    checkVideoSources(
      root,
      file,
      parsed.storyboard,
      assets.context,
      registry,
      emptyQuoteChecks(),
    ).filter((i) => i.level === "error"),
  ).toEqual([]);
});

it("1-1-3の全場面の根拠と素材が有効で、選択肢を相対import先から収集する", () => {
  const root = resolve(import.meta.dirname, "../..");
  const topicPath =
    "stages/claude-developer-foundations/modules/m1-model-basics/l1-tokens-and-context/t3-outputs-vary";
  const file = `${topicPath}/video.json`;
  const topic = join(root, topicPath);
  const raw = JSON.parse(readFileSync(join(root, file), "utf8"));
  const assets = storyboardAssets(root, topic, raw);
  const parsed = parseStoryboard(raw, assets.context);
  expect(parsed.issues.filter((i) => i.level === "error")).toEqual([]);
  if (!parsed.storyboard) throw new Error("1-1-3の絵コンテを読めません");
  const evidence = videoSourceEvidence(root, topic, parsed.storyboard);
  expect(evidence.quiz.motionText).toContain("同じ入力を何回も送り、条件を満たした割合で決める");
  expect(
    checkVideoSources(
      root,
      file,
      parsed.storyboard,
      assets.context,
      readSourceRegistry(root),
      emptyQuoteChecks(),
    ).filter((i) => i.level === "error"),
  ).toEqual([]);
});

it("同じ local motion のファイルは動画 1 本の中で 1 回だけ読む", () => {
  const root = mkdtempSync(join(tmpdir(), "video-source-evidence-"));
  const topic = join(root, "stages/example/modules/u01/l01/t01");
  const motion = join(topic, "motions/sample.tsx");
  mkdirSync(dirname(motion), { recursive: true });
  const body = 'export const label = "同じ文です";\n';
  writeFileSync(motion, body);
  const utf8Before = fsReads.utf8.length;
  const storyboard: VideoStoryboard = {
    schema: 2,
    brief: {
      goal: "動きを書けます。",
      stuck: "ずれます。",
      points: ["時刻です。"],
      leaveOut: ["立体"],
    },
    scenes: ["one", "two"].map((id) => ({
      kind: "motion" as const,
      id,
      title: id,
      motion: "local:sample" as const,
      beats: [{ say: "出します。" }],
      sources: [{ ref: "doc", quote: "引用です。" }],
    })),
  };
  try {
    const evidence = videoSourceEvidence(root, topic, storyboard);
    expect(fsReads.utf8.slice(utf8Before).filter((file) => file === motion)).toHaveLength(1);
    expect(evidence.one?.motionSources).toEqual(evidence.two?.motionSources);
    const key = relative(root, motion).replaceAll("\\", "/");
    expect(evidence.one?.motionSources?.[key]).toBe(body);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
