import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { afterEach, expect, it, vi } from "vitest";
import {
  quoteHash,
  quoteIsVerified,
  readQuoteChecks,
  sceneSupportHash,
  writeQuoteChecks,
} from "../src/video-sources.js";
import { parseStoryboard } from "../src/video-storyboard.js";
import type { SupportRequest } from "../src/video-sources.js";
import { checkVideoSources } from "./check-video.js";
import { storyboardAssets } from "./lib/storyboard-assets.js";
import { readSourceRegistry } from "../src/source-references.js";
import { verifyVideoSources } from "./verify-video-sources.js";

const roots: string[] = [];
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});
function fixture() {
  const root = mkdtempSync(join(tmpdir(), "verify-sources-"));
  roots.push(root);
  for (const dir of ["sources", "shots/claude", "clips", "topic"])
    mkdirSync(join(root, dir), { recursive: true });
  const registry = JSON.parse(
    readFileSync(resolve(import.meta.dirname, "../sources/registry.json"), "utf8"),
  );
  const source = registry.sources[0];
  writeFileSync(
    join(root, "sources/registry.json"),
    JSON.stringify({ schemaVersion: "2.1", sources: [source] }),
  );
  const sb = {
    schema: 2,
    summary: ["入力を確かめる", "文を読む"],
    brief: {
      goal: "入力を確かめます。",
      stuck: "入力に迷います。",
      points: ["文を読みます。"],
      leaveOut: ["詳細な操作"],
    },
    boards: {
      main: { cols: 1, rows: 1, nodes: [{ id: "a", label: "入力", icon: "file", at: [1, 1] }] },
    },
    scenes: ["first", "second"].map((id) => ({
      id,
      title: "入力",
      board: "main",
      sources: [{ ref: source.id, quote: "入力を確かめます。" }],
      beats: [{ say: "入力を確かめます。", show: ["a"] }],
    })),
  };
  expect(parseStoryboard(sb).issues.filter((i) => i.level === "error")).toEqual([]);
  const save = () => writeFileSync(join(root, "topic/video.json"), JSON.stringify(sb));
  save();
  const read = vi.fn(async () => ({ text: "入力を確かめます。", method: "fetch" as const }));
  const close = vi.fn(async () => {
    /* テスト用の reader は後片付け不要。 */
  });
  const log = vi.fn();
  return {
    root,
    sb,
    save,
    read,
    close,
    log,
    options: { root, reader: { read, close }, log, model: "test-model" },
  };
}
it("同じページは一度取得し、場面の変更後だけAI判定を取り直す", async () => {
  const f = fixture();
  const judge = vi.fn(async () => ({ unsupported: [] }));
  expect(await verifyVideoSources(["topic"], { ...f.options, judge })).toBe(0);
  expect(f.read).toHaveBeenCalledTimes(1);
  expect(judge).toHaveBeenCalledTimes(2);
  expect(f.close).toHaveBeenCalledOnce();
  const checks = readQuoteChecks(join(f.root, "sources/quote-checks.json"));
  expect(checks.quotes).toHaveLength(1);
  expect(checks.scenes.every((s) => s.result === "passed")).toBe(true);
  await verifyVideoSources(["topic"], { ...f.options, judge });
  expect(f.read).toHaveBeenCalledTimes(2);
  expect(judge).toHaveBeenCalledTimes(2);
  f.sb.scenes[0].beats[0].say = "もう一度確かめます。";
  f.save();
  await verifyVideoSources(["topic"], { ...f.options, judge });
  expect(judge).toHaveBeenCalledTimes(3);
});
it("前の場面の引用と素材名を渡し、画像は再送せず、前の引用の変更で後続も再判定する", async () => {
  const f = fixture();
  const png = Buffer.from("89504e470d0a1a0a", "hex");
  writeFileSync(join(f.root, "shots/claude/test.png"), png);
  writeFileSync(
    join(f.root, "shots/claude/test.json"),
    JSON.stringify({ width: 1, height: 1, regions: {} }),
  );
  const ref = f.sb.scenes[0].sources[0].ref;
  const sb = {
    ...f.sb,
    scenes: ["first", "second", "third"].map((id) => ({
      ...f.sb.scenes[0],
      id,
      sources: [
        { ref, quote: `${id} の引用。` },
        ...(id === "first" ? [{ capture: "shot:claude/test" }] : []),
      ],
    })),
  };
  const save = () => writeFileSync(join(f.root, "topic/video.json"), JSON.stringify(sb));
  save();
  f.read.mockResolvedValue({
    text: "first の引用。second の引用。third の引用。変更した引用。",
    method: "fetch",
  });
  const judge = vi.fn(async (_request: SupportRequest) => ({ unsupported: [] }));
  expect(await verifyVideoSources(["topic"], { ...f.options, judge })).toBe(0);
  expect(judge).toHaveBeenCalledTimes(3);
  const requests = judge.mock.calls.map(([request]) => request);
  const url = readSourceRegistry(f.root).get(ref)?.url;
  expect(JSON.parse(requests[0].user).previousSources).toEqual([]);
  expect(JSON.parse(requests[1].user).previousSources).toEqual([
    { ref, quote: "first の引用。", url },
    { capture: "shot:claude/test" },
  ]);
  expect(JSON.parse(requests[2].user).previousSources).toEqual([
    { ref, quote: "first の引用。", url },
    { capture: "shot:claude/test" },
    { ref, quote: "second の引用。", url },
  ]);
  expect(requests[1].user).not.toContain("third の引用。");
  expect(requests.map((r) => r.images.length)).toEqual([1, 0, 0]);
  const checks = () => readQuoteChecks(join(f.root, "sources/quote-checks.json"));
  const oldHashes = checks().scenes.map((s) => s.contentHash);
  await verifyVideoSources(["topic"], { ...f.options, judge });
  expect(judge).toHaveBeenCalledTimes(3);
  sb.scenes[0].sources[0] = { ref, quote: "変更した引用。" };
  save();
  expect(await verifyVideoSources(["topic"], { ...f.options, judge })).toBe(0);
  expect(judge).toHaveBeenCalledTimes(6);
  checks().scenes.forEach((s, i) => {
    expect(s.contentHash).not.toBe(oldHashes[i]);
  });
});
it("前の場面の引用を確認できないときは、後続の判定済み記録も再利用しない", async () => {
  const f = fixture();
  f.sb.scenes[1].sources[0].quote = "文を読みます。";
  f.save();
  const judge = vi.fn(async () => ({ unsupported: [] }));
  f.read.mockResolvedValue({ text: "入力を確かめます。文を読みます。", method: "fetch" });
  expect(await verifyVideoSources(["topic"], { ...f.options, judge })).toBe(0);
  f.read.mockResolvedValue({ text: "文を読みます。", method: "fetch" });
  expect(await verifyVideoSources(["topic"], { ...f.options, judge })).toBe(1);
  expect(judge).toHaveBeenCalledTimes(2);
  expect(
    readQuoteChecks(join(f.root, "sources/quote-checks.json")).scenes.map((s) => s.result),
  ).toEqual(["unjudged", "unjudged"]);
});
it("見つからない引用は場面・引用・近い文を報告し、AIを呼ばず失敗する", async () => {
  const f = fixture();
  f.read.mockResolvedValue({ text: "入力を確認します。", method: "fetch" });
  const judge = vi.fn();
  expect(await verifyVideoSources(["topic"], { ...f.options, judge })).toBe(1);
  expect(judge).not.toHaveBeenCalled();
  expect(f.log.mock.calls.flat().join("\n")).toContain("topic/video.json:first");
  expect(f.log.mock.calls.flat().join("\n")).toContain("近い文: 入力を確認します。");
  expect(readQuoteChecks(join(f.root, "sources/quote-checks.json")).quotes).toEqual([]);
});
it("APIキーが無くても引用を取得し、AIは未判定にする", async () => {
  vi.stubEnv("GEMINI_API_KEY", "");
  const f = fixture();
  expect(await verifyVideoSources(["topic"], f.options)).toBe(0);
  expect(f.read).toHaveBeenCalledOnce();
  const checks = readQuoteChecks(join(f.root, "sources/quote-checks.json"));
  expect(checks.quotes[0].result).toBe("found");
  expect(checks.scenes[0].result).toBe("unjudged");
  expect(f.log.mock.calls.flat().join("\n")).toContain("判定していない");
});
it("根拠のない主張があれば記録して終了コード1を返す", async () => {
  const f = fixture();
  expect(
    await verifyVideoSources(["topic"], {
      ...f.options,
      judge: async () => ({ unsupported: [{ claim: "必ず正しい", reason: "引用に保証がない" }] }),
    }),
  ).toBe(1);
  expect(readQuoteChecks(join(f.root, "sources/quote-checks.json")).scenes[0].result).toBe(
    "failed",
  );
});
it("認証や通信の失敗は成功として記録しない", async () => {
  const f = fixture();
  const read = vi.fn(async () => ({
    text: "入力を確かめます。",
    method: "browser" as const,
    error: "認証が必要です",
  }));
  expect(
    await verifyVideoSources(["topic"], { ...f.options, reader: { read, close: f.close } }),
  ).toBe(1);
  expect(readQuoteChecks(join(f.root, "sources/quote-checks.json")).quotes).toEqual([]);
});

it.each(["missing", "unavailable", "throw"])(
  "%sなら同じ引用の古い記録だけを消し、未確認に戻す",
  async (failure) => {
    const f = fixture();
    const judge = vi.fn(async () => ({ unsupported: [] }));
    expect(await verifyVideoSources(["topic"], { ...f.options, judge })).toBe(0);
    const file = join(f.root, "sources/quote-checks.json");
    const previous = readQuoteChecks(file);
    const others = [
      { ...previous.quotes[0], ref: "SRC-other" },
      { ...previous.quotes[0], quoteHash: quoteHash("別の引用") },
    ];
    previous.quotes.push(...others);
    writeQuoteChecks(file, previous);
    const read = vi.fn(async () => {
      if (failure === "throw") throw new Error("通信失敗");
      return {
        text: "別の本文",
        method: "browser" as const,
        error: failure === "unavailable" ? "取得失敗" : undefined,
      };
    });
    expect(
      await verifyVideoSources(["topic"], {
        ...f.options,
        judge,
        reader: { read, close: f.close },
      }),
    ).toBe(1);
    const checks = readQuoteChecks(file);
    expect(checks.quotes).toHaveLength(2);
    expect(checks.quotes).toEqual(expect.arrayContaining(others));
    expect(quoteIsVerified(f.sb.scenes[0].sources[0], readSourceRegistry(f.root), checks)).toBe(
      false,
    );
    expect(judge).toHaveBeenCalledTimes(2);
    const parsed = parseStoryboard(f.sb).storyboard;
    if (!parsed) throw new Error("不正な fixture");
    expect(
      checkVideoSources(
        f.root,
        "topic/video.json",
        parsed,
        storyboardAssets(f.root, join(f.root, "topic"), f.sb).context,
        readSourceRegistry(f.root),
        checks,
      ),
    ).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          level: "warning",
          message: expect.stringContaining("引用をまだページで確かめていません"),
        }),
      ]),
    );
  },
);

it("撮影のPNGをbase64で送り、画像の変更でAI判定とvideo:checkを更新する", async () => {
  const f = fixture();
  const png = Buffer.from("89504e470d0a1a0a", "hex");
  writeFileSync(join(f.root, "shots/claude/test.png"), png);
  writeFileSync(
    join(f.root, "shots/claude/test.json"),
    JSON.stringify({ width: 1, height: 1, regions: {} }),
  );
  const sb = {
    ...f.sb,
    scenes: [{ ...f.sb.scenes[0], sources: [{ capture: "shot:claude/test" }] }],
  };
  writeFileSync(join(f.root, "topic/video.json"), JSON.stringify(sb));
  const judge = vi.fn(async (_request: SupportRequest) => ({ unsupported: [] }));
  expect(await verifyVideoSources(["topic"], { ...f.options, judge })).toBe(0);
  expect(f.read).not.toHaveBeenCalled();
  expect(judge.mock.calls[0][0].images).toEqual([
    { mimeType: "image/png", data: png.toString("base64") },
  ]);
  const check = () => {
    const parsed = parseStoryboard(sb).storyboard;
    if (!parsed) throw new Error("不正な fixture");
    return checkVideoSources(
      f.root,
      "topic/video.json",
      parsed,
      storyboardAssets(f.root, join(f.root, "topic"), sb).context,
      readSourceRegistry(f.root),
      readQuoteChecks(join(f.root, "sources/quote-checks.json")),
    );
  };
  expect(check()).toEqual([]);
  writeFileSync(
    join(f.root, "shots/claude/test.png"),
    Buffer.concat([png, Buffer.from("changed")]),
  );
  expect(check().some((i) => i.message.includes("判定が"))).toBe(true);
  await verifyVideoSources(["topic"], { ...f.options, judge });
  expect(judge).toHaveBeenCalledTimes(2);
});

it("引用の取得中に PNG が変わっても、判定画像と記録ハッシュには同じ読み込みを使う", async () => {
  const f = fixture();
  const file = join(f.root, "shots/claude/test.png");
  const png = Buffer.from("89504e470d0a1a0a", "hex");
  writeFileSync(file, png);
  writeFileSync(
    join(f.root, "shots/claude/test.json"),
    JSON.stringify({ width: 1, height: 1, regions: {} }),
  );
  const sb = {
    ...f.sb,
    scenes: [
      { ...f.sb.scenes[0], sources: [...f.sb.scenes[0].sources, { capture: "shot:claude/test" }] },
    ],
  };
  writeFileSync(join(f.root, "topic/video.json"), JSON.stringify(sb));
  f.read.mockImplementation(async () => {
    writeFileSync(file, Buffer.concat([png, Buffer.from("changed")]));
    return { text: "入力を確かめます。", method: "fetch" };
  });
  const judge = vi.fn(async (_request: SupportRequest) => ({ unsupported: [] }));
  expect(await verifyVideoSources(["topic"], { ...f.options, judge })).toBe(0);
  const request = judge.mock.calls[0][0];
  expect(request.images).toEqual([{ mimeType: "image/png", data: png.toString("base64") }]);
  const evidence = JSON.parse(request.user);
  expect(evidence.captureHashes["shot:claude/test"]).toBe(quoteHash(request.images[0].data));
  const parsed = parseStoryboard(sb).storyboard;
  if (!parsed) throw new Error("絵コンテを読めません");
  const expectedHash = sceneSupportHash(parsed, parsed.scenes[0], readSourceRegistry(f.root), {
    captureHashes: evidence.captureHashes,
    motionSources: evidence.motionSources,
    motionText: evidence.motionText,
  });
  expect(readQuoteChecks(join(f.root, "sources/quote-checks.json")).scenes[0].contentHash).toBe(
    expectedHash,
  );
});

it("引用3件と撮影3件を、PNGの本体も含めてAIのHTTP要求に渡す", async () => {
  vi.stubEnv("GEMINI_API_KEY", "test-key");
  const f = fixture();
  const png = Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aD1sAAAAASUVORK5CYII=",
    "base64",
  );
  const captures = [1, 2, 3].map((n) => {
    writeFileSync(join(f.root, `shots/claude/test-${n}.png`), png);
    writeFileSync(
      join(f.root, `shots/claude/test-${n}.json`),
      JSON.stringify({ width: 1, height: 1, regions: {} }),
    );
    return { capture: `shot:claude/test-${n}` };
  });
  const quotes = ["入力を確かめます。", "文を読みます。", "もう一度確かめます。"].map((quote) => ({
    ref: f.sb.scenes[0].sources[0].ref,
    quote,
  }));
  const sb = {
    ...f.sb,
    scenes: [{ ...f.sb.scenes[0], sources: [...quotes, ...captures] }],
  };
  writeFileSync(join(f.root, "topic/video.json"), JSON.stringify(sb));
  f.read.mockResolvedValue({ text: quotes.map((q) => q.quote).join("\n"), method: "fetch" });
  const api = vi.fn(async (_url: string, _init?: RequestInit) =>
    Response.json({
      candidates: [{ content: { parts: [{ text: JSON.stringify({ unsupported: [] }) }] } }],
    }),
  );
  vi.stubGlobal("fetch", api);
  expect(await verifyVideoSources(["topic"], f.options)).toBe(0);
  expect(api).toHaveBeenCalledOnce();
  const [url, init] = api.mock.calls[0];
  expect(url).toBe(
    "https://generativelanguage.googleapis.com/v1beta/models/test-model:generateContent",
  );
  expect(init?.method).toBe("POST");
  const payload = JSON.parse(String(init?.body));
  const parts = payload.contents[0].parts;
  expect(parts).toHaveLength(4);
  expect(JSON.parse(parts[0].text).sources).toEqual([
    ...quotes.map((q) => ({ ...q, url: readSourceRegistry(f.root).get(q.ref)?.url })),
    ...captures,
  ]);
  expect(parts.slice(1)).toEqual(
    captures.map(() => ({ inlineData: { mimeType: "image/png", data: png.toString("base64") } })),
  );
  expect(readQuoteChecks(join(f.root, "sources/quote-checks.json")).scenes[0].result).toBe(
    "passed",
  );
});

it("AI の判定の回数と使用量を最後に 1 行だけ表示し、判定済みなら出さない", async () => {
  vi.stubEnv("GEMINI_API_KEY", "test-key");
  const f = fixture();
  const api = vi.fn(async (_url: string, _init?: RequestInit) =>
    Response.json({
      candidates: [{ content: { parts: [{ text: JSON.stringify({ unsupported: [] }) }] } }],
      usageMetadata: {
        promptTokenCount: 1000,
        cachedContentTokenCount: 100,
        candidatesTokenCount: 20,
        thoughtsTokenCount: 300,
        totalTokenCount: 1320,
      },
    }),
  );
  vi.stubGlobal("fetch", api);
  expect(await verifyVideoSources(["topic"], f.options)).toBe(0);
  expect(api).toHaveBeenCalledTimes(2);
  const lines = f.log.mock.calls.map(([m]) => String(m)).filter((m) => m.startsWith("AI の判定"));
  expect(lines).toEqual([
    "AI の判定 2 回: 入力 2000 (うちキャッシュ 200)・出力 40・考えた量 600 トークン、目安 不明",
  ]);
  expect(String(f.log.mock.calls.at(-1)?.[0])).toBe(lines[0]);
  f.log.mockClear();
  expect(await verifyVideoSources(["topic"], f.options)).toBe(0);
  expect(api).toHaveBeenCalledTimes(2);
  expect(f.log.mock.calls.some(([m]) => String(m).startsWith("AI の判定"))).toBe(false);
});

it("AI の判定が失敗した回も数え、使用量は成功したぶんだけにする", async () => {
  vi.stubEnv("GEMINI_API_KEY", "test-key");
  const f = fixture();
  let n = 0;
  const api = vi.fn(async (_url: string, _init?: RequestInit) => {
    n += 1;
    if (n === 2) return new Response("unauthorized", { status: 401 });
    return Response.json({
      candidates: [{ content: { parts: [{ text: JSON.stringify({ unsupported: [] }) }] } }],
      usageMetadata: {
        promptTokenCount: 1000,
        cachedContentTokenCount: 100,
        candidatesTokenCount: 20,
        thoughtsTokenCount: 300,
        totalTokenCount: 1320,
      },
    });
  });
  vi.stubGlobal("fetch", api);
  expect(await verifyVideoSources(["topic"], f.options)).toBe(1);
  expect(api).toHaveBeenCalledTimes(2);
  const lines = f.log.mock.calls.map(([m]) => String(m)).filter((m) => m.startsWith("AI の判定"));
  expect(lines).toEqual([
    "AI の判定 2 回 (うち失敗 1 回。使用量は成功したぶんだけ): 入力 1000 (うちキャッシュ 100)・出力 20・考えた量 300 トークン、目安 不明",
  ]);
});

it("clip は実在を確かめてもAI判定を行わない", async () => {
  const f = fixture();
  mkdirSync(join(f.root, "clips/claude"));
  writeFileSync(join(f.root, "clips/test.mp4"), "test");
  writeFileSync(
    join(f.root, "clips/claude/test.json"),
    JSON.stringify({
      video: "clips/test.mp4",
      width: 1,
      height: 1,
      fps: 30,
      duration: 2,
      marks: { first: [0, 1] },
      regions: {},
    }),
  );
  const sb = {
    ...f.sb,
    scenes: [{ ...f.sb.scenes[0], sources: [{ capture: "clip:claude/test#first" }] }],
  };
  writeFileSync(join(f.root, "topic/video.json"), JSON.stringify(sb));
  const judge = vi.fn();
  expect(await verifyVideoSources(["topic"], { ...f.options, judge })).toBe(0);
  expect(judge).not.toHaveBeenCalled();
  expect(readQuoteChecks(join(f.root, "sources/quote-checks.json")).scenes[0].result).toBe(
    "unjudged",
  );
});
