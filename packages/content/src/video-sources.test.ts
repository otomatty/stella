import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  checkSceneSources,
  closestSentence,
  containsQuote,
  emptyQuoteChecks,
  judgeSceneSupport,
  normalizeQuote,
  parseQuoteChecks,
  quoteHash,
  readQuoteChecks,
  sceneSupportHash,
  sceneSupportInput,
  writeQuoteChecks,
  type QuoteCheck,
  type SceneCheck,
} from "./video-sources.js";
import type { StoryboardContext, VideoStoryboard } from "./video-storyboard.js";

const registry = new Map([["SRC-test", { url: "https://example.com/page" }]]);
const context: StoryboardContext = {
  shots: { "claude/test": { width: 1, height: 1, regions: {} } },
  artFiles: new Set(),
  clips: {
    "claude/test": {
      video: "clips/test.mp4",
      width: 1,
      height: 1,
      fps: 30,
      duration: 2,
      marks: { first: [0, 1] },
      regions: {},
    },
  },
};
const storyboard = (): VideoStoryboard => ({
  schema: 2,
  brief: { goal: "目標", stuck: "迷い", points: ["要点"], leaveOut: [] },
  boards: { main: { cols: 1, rows: 1, nodes: [{ id: "a", label: "入力", at: [1, 1] }] } },
  scenes: [
    {
      id: "one",
      title: "入力",
      board: "main",
      beats: [{ say: "入力を確かめます。" }],
      sources: [{ ref: "SRC-test", quote: "入力を確かめます。" }],
    },
  ],
});
describe("場面の引用", () => {
  it("記録をキーの文字列順で保存し、重複は最後を残す", () => {
    const dir = mkdtempSync(join(tmpdir(), "quote-checks-"));
    try {
      const file = join(dir, "quote-checks.json");
      const quote = (ref: string, hash: string): QuoteCheck => ({
        ref,
        quoteHash: hash.repeat(64),
        url: "https://example.com/page",
        checkedAt: "2026-11-30T00:00:00.000Z",
        method: "fetch",
        result: "found",
      });
      const scene = (storyboard: string, id: string): SceneCheck => ({
        storyboard,
        scene: id,
        contentHash: quoteHash(id),
        checkedAt: "2026-11-30T00:00:00.000Z",
        result: "unjudged",
        unsupported: [],
      });
      const lastQuote = { ...quote("A", "a"), method: "browser" as const };
      const lastScene = { ...scene("A/video.json", "a"), reason: "最後の記録" };
      const checks = emptyQuoteChecks();
      checks.quotes = [quote("a", "a"), quote("A", "b"), quote("A", "a"), lastQuote];
      checks.scenes = [
        scene("a/video.json", "a"),
        scene("A/video.json", "a"),
        scene("A/video.json", "Z"),
        lastScene,
      ];
      const original = structuredClone(checks);
      writeQuoteChecks(file, checks);
      expect(readQuoteChecks(file)).toEqual({
        schema: 1,
        quotes: [lastQuote, quote("A", "b"), quote("a", "a")],
        scenes: [scene("A/video.json", "Z"), lastScene, scene("a/video.json", "a")],
      });
      expect(checks).toEqual(original);
      const first = readFileSync(file, "utf8");
      writeQuoteChecks(file, readQuoteChecks(file));
      expect(readFileSync(file, "utf8")).toBe(first);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
  it("NFKC・空白・括弧をそろえ、語句・句読点・英字の大小は変えない", () => {
    expect(normalizeQuote(" Ａ（１）　\n  B ")).toBe("A(1) B");
    expect(containsQuote("前文。Ａ（１）　\n B。後文。", "A(1) B。")).toBe(true);
    expect(containsQuote("A(1) B。", "a(1) B。")).toBe(false);
    expect(containsQuote("A(1) B。", "A(1) B！")).toBe(false);
    expect(containsQuote("入力を確認します。", "入力を確かめます。")).toBe(false);
    expect(containsQuote("本文", " \n")).toBe(false);
    expect(closestSentence("今日は晴れです。入力を確認します。", "入力を確かめます。")).toBe(
      "入力を確認します。",
    );
  });
  it("未確認・URLや原文の変更・失敗した記録は警告になる", () => {
    const sb = storyboard(),
      checks = emptyQuoteChecks();
    const warnings = () => checkSceneSources(sb, registry, context, checks, "topic/video.json");
    expect(warnings().filter((i) => i.level === "warning")).toHaveLength(2);
    checks.quotes.push({
      ref: "SRC-test",
      url: "https://example.com/page",
      quoteHash: quoteHash("入力を確かめます。"),
      checkedAt: new Date().toISOString(),
      method: "fetch",
      result: "found",
    });
    checks.scenes.push({
      storyboard: "topic/video.json",
      scene: "one",
      contentHash: sceneSupportHash(sb, sb.scenes[0], registry),
      checkedAt: new Date().toISOString(),
      model: "test",
      result: "passed",
      unsupported: [],
    });
    expect(warnings()).toEqual([]);
    checks.quotes[0].url += "/changed";
    expect(warnings().some((i) => i.message.includes("引用をまだ"))).toBe(true);
    checks.quotes[0].url = "https://example.com/page";
    checks.quotes[0].quoteHash = quoteHash("別の文");
    expect(warnings().some((i) => i.message.includes("引用をまだ"))).toBe(true);
    checks.quotes[0].quoteHash = quoteHash("入力を確かめます。");
    checks.quotes[0].result = "missing";
    expect(warnings().some((i) => i.message.includes("引用をまだ"))).toBe(true);
    sb.scenes[0].beats[0].say = "別の説明です。";
    expect(warnings().some((i) => i.message.includes("判定が"))).toBe(true);
  });
  it.each([
    [],
    [{ ref: "absent", quote: "文" }],
    [{ ref: "SRC-test", quote: " " }],
    [{ ref: "SRC-test", quote: "あ".repeat(121) }],
    [{ ref: "SRC-test", quote: "a".repeat(301) }],
    [{ capture: "shot:claude/absent" }],
    [{ capture: "clip:claude/test#absent" }],
    [{ capture: "art:test" }],
    [{ capture: "shot:claude/test", quote: "文" }],
    Array.from({ length: 4 }, () => ({ capture: "shot:claude/test" })),
  ])("不正な sources をエラーにする: %j", (...sources) => {
    const sb = storyboard();
    // it.each の各行を sources 配列として検査する。
    sb.scenes[0].sources = sources as (typeof sb.scenes)[0]["sources"];
    expect(checkSceneSources(sb, registry, context).some((i) => i.level === "error")).toBe(true);
  });
  it("前の場面の sources が不正でも、後続の検査を止めずエラーを返す", () => {
    const sb = storyboard();
    sb.scenes.push({ ...structuredClone(sb.scenes[0]), id: "two" });
    sb.scenes[0].sources = [null, "不正な根拠"] as unknown as (typeof sb.scenes)[0]["sources"];
    expect(
      checkSceneSources(sb, registry, context).filter((i) => i.level === "error"),
    ).toHaveLength(2);
  });
  it("省略は警告、schema 1 は対象外、実在する素材と上限内の引用は有効", () => {
    const sb = storyboard();
    delete sb.scenes[0].sources;
    expect(checkSceneSources(sb, registry, context)[0].level).toBe("warning");
    sb.schema = 1;
    expect(checkSceneSources(sb, registry, context)).toEqual([]);
    sb.schema = 2;
    for (const sources of [
      [{ capture: "shot:claude/test" }],
      [{ capture: "clip:claude/test#first" }],
      [{ capture: "clip:claude/test" }],
      [{ ref: "SRC-test", quote: "a".repeat(300) }],
      [{ ref: "SRC-test", quote: "あ".repeat(120) }],
    ]) {
      sb.scenes[0].sources = sources;
      expect(checkSceneSources(sb, registry, context).filter((i) => i.level === "error")).toEqual(
        [],
      );
    }
  });
  it.each([
    { quotes: 3, captures: 0, error: undefined },
    { quotes: 0, captures: 3, error: undefined },
    { quotes: 3, captures: 3, error: undefined },
    { quotes: 4, captures: 2, error: "引用 (ref + quote) は1場面3件まで" },
    { quotes: 2, captures: 4, error: "撮影 (capture) は1場面3件まで" },
    { quotes: 3, captures: 4, error: "sources は1〜6件" },
  ])("引用$quotes件・撮影$captures件の上限を検査する", ({ quotes, captures, error }) => {
    const sb = storyboard();
    sb.scenes[0].sources = [
      ...Array.from({ length: quotes }, () => ({ ref: "SRC-test", quote: "入力を確かめます。" })),
      ...Array.from({ length: captures }, () => ({ capture: "shot:claude/test" })),
    ];
    const errors = checkSceneSources(sb, registry, context).filter((i) => i.level === "error");
    if (error) expect(errors.some((i) => i.message.includes(error))).toBe(true);
    else expect(errors).toEqual([]);
  });
  it("記録を読み書きし、手動の記録や不整合な合格は受け付けない", () => {
    const dir = mkdtempSync(join(tmpdir(), "quote-checks-"));
    try {
      const file = join(dir, "quote-checks.json");
      expect(readQuoteChecks(file)).toEqual(emptyQuoteChecks());
      const checks = emptyQuoteChecks();
      checks.quotes.push({
        ref: "SRC-test",
        url: "https://example.com",
        quoteHash: quoteHash("文"),
        method: "browser",
        checkedAt: new Date().toISOString(),
        result: "found",
      });
      writeQuoteChecks(file, checks);
      expect(readQuoteChecks(file)).toEqual(checks);
      expect(() =>
        parseQuoteChecks({ ...checks, quotes: [{ ...checks.quotes[0], method: "manual" }] }),
      ).toThrow();
      expect(() =>
        parseQuoteChecks({
          ...checks,
          scenes: [
            {
              storyboard: "a",
              scene: "b",
              contentHash: quoteHash("x"),
              checkedAt: new Date().toISOString(),
              result: "passed",
              model: "test",
              unsupported: [{ claim: "文", reason: "根拠なし" }],
            },
          ],
        }),
      ).toThrow();
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
  it("場面・表示文字・引用先・撮影・motionの変更で判定を更新する", () => {
    const sb = storyboard();
    const original = sceneSupportHash(sb, sb.scenes[0], registry);
    expect(
      sceneSupportHash(
        sb,
        sb.scenes[0],
        new Map([["SRC-test", { url: "https://example.com/new" }]]),
      ),
    ).not.toBe(original);
    expect(
      sceneSupportHash(sb, sb.scenes[0], registry, { captureHashes: { shot: "changed" } }),
    ).not.toBe(original);
    expect(
      sceneSupportHash(sb, sb.scenes[0], registry, { motionSources: { motion: "新しい選択肢" } }),
    ).not.toBe(original);
    if (!sb.boards) throw new Error("fixture に図がありません");
    sb.boards.main.nodes[0].label = "新しい表示";
    expect(sceneSupportHash(sb, sb.scenes[0], registry)).not.toBe(original);
  });
  it("前の場面の根拠だけを渡し、引用・出典URL・素材名の変更で後続の記録を古くする", () => {
    const sb = storyboard();
    sb.scenes = ["one", "two", "three"].map((id) => ({
      ...structuredClone(sb.scenes[0]),
      id,
      sources: [{ ref: `SRC-${id}`, quote: `${id} の引用` }],
    }));
    sb.scenes[0].sources?.push({ capture: "shot:claude/test" });
    const refs = new Map(
      sb.scenes.map((s) => [`SRC-${s.id}`, { url: `https://example.com/${s.id}` }]),
    );
    const current = sb.scenes[1];
    expect(sceneSupportInput(sb, sb.scenes[0], refs).previousSources).toEqual([]);
    expect(sceneSupportInput(sb, current, refs).previousSources).toEqual([
      { ref: "SRC-one", quote: "one の引用", url: "https://example.com/one" },
      { capture: "shot:claude/test" },
    ]);
    const checks = emptyQuoteChecks();
    const original = sceneSupportHash(sb, current, refs);
    checks.scenes.push({
      storyboard: "topic/video.json",
      scene: current.id,
      contentHash: original,
      checkedAt: new Date().toISOString(),
      model: "test",
      result: "passed",
      unsupported: [],
    });
    const stale = () =>
      checkSceneSources(sb, refs, context, checks, "topic/video.json").some(
        (i) => i.path === "scenes[1].sources" && i.message.includes("判定が"),
      );
    expect(stale()).toBe(false);
    sb.scenes[2].sources = [{ ref: "SRC-three", quote: "あとの場面の変更" }];
    expect(sceneSupportHash(sb, current, refs)).toBe(original);
    expect(stale()).toBe(false);
    const previousSources = structuredClone(sb.scenes[0].sources);
    sb.scenes[0].sources = [
      { ref: "SRC-one", quote: "前の場面の変更" },
      { capture: "shot:claude/test" },
    ];
    expect(stale()).toBe(true);
    sb.scenes[0].sources = previousSources;
    refs.set("SRC-one", { url: "https://example.com/changed" });
    expect(stale()).toBe(true);
    refs.set("SRC-one", { url: "https://example.com/one" });
    sb.scenes[0].sources = [
      { ref: "SRC-one", quote: "one の引用" },
      { capture: "clip:claude/test#first" },
    ];
    expect(stale()).toBe(true);
  });
  it("AI呼び出しを差し替え、主張があれば不合格・空なら合格にする", async () => {
    const request = { system: "検査", user: "場面", images: [] };
    expect(await judgeSceneSupport(request, async () => ({ unsupported: [] }))).toEqual({
      result: "passed",
      unsupported: [],
    });
    expect(
      (
        await judgeSceneSupport(request, async () => ({
          unsupported: [{ claim: "必ず同じになる", reason: "保証は引用にない" }],
        }))
      ).result,
    ).toBe("failed");
    await expect(judgeSceneSupport(request, async () => ({}))).rejects.toThrow();
  });
});
