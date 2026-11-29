import { chromium, type Browser } from "playwright";
import { beforeEach, expect, it, vi } from "vitest";
import { fetchSourceHtml } from "../../src/source-links.js";
import { createQuotePageReader } from "./source-quote-pages.js";

vi.mock("playwright", () => ({ chromium: { launch: vi.fn() } }));
vi.mock("../../src/source-links.js", () => ({
  fetchSourceHtml: vi.fn(),
  SOURCE_TIMEOUT_MS: 10_000,
}));
beforeEach(() => vi.resetAllMocks());

function fixture(staticText: string, browserText: string, scripted = false, login = false) {
  const context = (text: string, dynamic: boolean) => {
    const page = {
      setContent: vi.fn(async () => undefined),
      goto: vi.fn(async () => ({ ok: () => true })),
      waitForFunction: vi.fn(async () => undefined),
      url: () => (login ? "https://example.com/login" : "https://example.com/page"),
      locator: (selector: string) => ({
        innerText: vi.fn(async () => text),
        count: vi.fn(async () =>
          selector.startsWith("script") ? Number(scripted) : dynamic ? Number(login) : 0,
        ),
      }),
    };
    return {
      page,
      newPage: vi.fn(async () => page),
      route: vi.fn(async () => undefined),
      close: vi.fn(async () => undefined),
    };
  };
  const staticContext = context(staticText, false),
    dynamicContext = context(browserText, true);
  const browser = {
    newContext: vi.fn().mockResolvedValueOnce(staticContext).mockResolvedValueOnce(dynamicContext),
    close: vi.fn(async () => undefined),
  };
  vi.mocked(chromium.launch).mockResolvedValue(browser as unknown as Browser);
  vi.mocked(fetchSourceHtml).mockResolvedValue("<body>本文</body>");
  return { browser, staticContext, dynamicContext, reader: createQuotePageReader() };
}
it("HTMLの表示本文で見つかればfetchとして記録し、ページへ移動しない", async () => {
  const f = fixture("引用です。", "使わない");
  expect(await f.reader.read("https://example.com/page", ["引用です。"])).toEqual({
    text: "引用です。",
    method: "fetch",
  });
  expect(f.staticContext.page.goto).not.toHaveBeenCalled();
  expect(f.browser.newContext).toHaveBeenCalledOnce();
  expect(f.staticContext.route).toHaveBeenCalled();
  await f.reader.close();
  expect(f.browser.close).toHaveBeenCalledOnce();
});
it("HTMLに無い引用をChromiumの描画後の本文で探す", async () => {
  const f = fixture("読み込み中", "引用です。");
  expect(await f.reader.read("https://example.com/page", ["引用です。"])).toEqual({
    text: "引用です。",
    method: "browser",
  });
  expect(f.dynamicContext.page.goto).toHaveBeenCalledWith(
    "https://example.com/page",
    expect.objectContaining({ timeout: 10_000 }),
  );
  expect(f.dynamicContext.page.waitForFunction).toHaveBeenCalled();
  expect(f.staticContext.close).toHaveBeenCalledOnce();
  expect(f.dynamicContext.close).toHaveBeenCalledOnce();
  await f.reader.close();
});
it("scriptが非表示にする可能性のある文はHTMLの一致だけで通さない", async () => {
  const f = fixture("引用です。", "描画後にはありません。", true);
  expect(await f.reader.read("https://example.com/page", ["引用です。"])).toEqual({
    text: "描画後にはありません。",
    method: "browser",
  });
  await f.reader.close();
});
it("ログイン先に引用と同じ文があっても取得失敗にする", async () => {
  const f = fixture("読み込み中", "引用です。", true, true);
  expect((await f.reader.read("https://example.com/page", ["引用です。"])).error).toContain(
    "認証が必要",
  );
  await f.reader.close();
});
it("Chromiumを起動できなければ失敗を返し、終了処理で記録を妨げない", async () => {
  vi.mocked(fetchSourceHtml).mockResolvedValue("<body>引用です。</body>");
  vi.mocked(chromium.launch).mockRejectedValue(new Error("Chromium unavailable"));
  const reader = createQuotePageReader();
  expect((await reader.read("https://example.com/page", ["引用です。"])).error).toContain(
    "Chromium unavailable",
  );
  await expect(reader.close()).resolves.toBeUndefined();
});
