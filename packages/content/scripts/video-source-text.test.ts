import { expect, it, vi } from "vitest";
import { videoSourceText } from "./video-source-text.js";
import type { QuotePage } from "./lib/source-quote-pages.js";

function fixture(
  page: QuotePage = { text: "First line.\n\n  \r\nSecond line.\r\nLast line.", method: "fetch" },
) {
  const read = vi.fn(async () => page);
  const close = vi.fn(async () => undefined);
  const log = vi.fn();
  return {
    registry: new Map([["SRC-test", { url: "https://example.com/page" }]]),
    reader: { read, close },
    log,
  };
}

it("URLと読み方に続けて空でない行を出し、readerを閉じる", async () => {
  const f = fixture();
  expect(await videoSourceText(["--", "SRC-test"], f)).toBe(0);
  expect(f.log.mock.calls.flat()).toEqual([
    "URL: https://example.com/page\n読み方: fetch",
    "First line.",
    "Second line.",
    "Last line.",
  ]);
  expect(f.reader.read).toHaveBeenCalledWith("https://example.com/page", []);
  expect(f.reader.close).toHaveBeenCalledOnce();
});

it("複数のgrepを大小文字を区別せずORで探す", async () => {
  const f = fixture();
  expect(await videoSourceText(["SRC-test", "--grep", "FIRST", "--grep", "last"], f)).toBe(0);
  expect(f.log.mock.calls.flat().slice(1)).toEqual(["First line.", "Last line."]);
});

it("quoteをreaderに渡し、全角半角と空白をそろえて本文全体と照合する", async () => {
  const f = fixture({ text: "Ａ（１）\n B。", method: "browser" });
  expect(await videoSourceText(["SRC-test", "--quote", "A(1) B。", "--quote", "B。"], f)).toBe(0);
  expect(f.reader.read).toHaveBeenCalledWith("https://example.com/page", ["A(1) B。", "B。"]);
  expect(f.log.mock.calls.flat()).toEqual([
    "URL: https://example.com/page\n読み方: browser",
    "一致: A(1) B。",
    "一致: B。",
  ]);
});

it("grepとquoteを併用し、一つでも不一致なら近い文と終了コード1を返す", async () => {
  const f = fixture({ text: "今日は晴れです。\n入力を確認します。", method: "fetch" });
  expect(
    await videoSourceText(
      [
        "SRC-test",
        "--grep",
        "晴れ",
        "--quote",
        "入力を確認します。",
        "--quote",
        "入力を確かめます。",
      ],
      f,
    ),
  ).toBe(1);
  expect(f.log.mock.calls.flat().slice(1)).toEqual([
    "今日は晴れです。",
    "一致: 入力を確認します。",
    "不一致: 入力を確かめます。",
    "近い文: 入力を確認します。",
  ]);
  expect(f.reader.close).toHaveBeenCalledOnce();
});

it("未登録のIDではページを取得しない", async () => {
  const f = fixture();
  await expect(videoSourceText(["unknown"], f)).rejects.toThrow("未登録の出典: unknown");
  expect(f.reader.read).not.toHaveBeenCalled();
});

it.each([[], ["SRC-test", "extra"], ["SRC-test", "--grep"], ["SRC-test", "--unknown"]])(
  "引数が不正ならページを取得しない: %j",
  async (...args) => {
    const f = fixture();
    await expect(videoSourceText(args, f)).rejects.toThrow();
    expect(f.reader.read).not.toHaveBeenCalled();
  },
);

it("読み取り失敗では本文を出さず、エラーと終了コード1を返す", async () => {
  const f = fixture({ text: "不完全な本文", method: "browser", error: "取得できません" });
  expect(await videoSourceText(["SRC-test"], f)).toBe(1);
  expect(f.log.mock.calls.flat()).toEqual([
    "URL: https://example.com/page\n読み方: browser",
    "エラー: 取得できません",
  ]);
  expect(f.reader.close).toHaveBeenCalledOnce();
});

it("readerが例外を投げても閉じる", async () => {
  const f = fixture();
  f.reader.read.mockRejectedValue(new Error("通信失敗"));
  await expect(videoSourceText(["SRC-test"], f)).rejects.toThrow("通信失敗");
  expect(f.reader.close).toHaveBeenCalledOnce();
});
