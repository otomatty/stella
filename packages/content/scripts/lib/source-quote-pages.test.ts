import { chromium, type Browser } from "playwright";
import { beforeEach, expect, it, vi } from "vitest";
import { fetchSourceDocument } from "../../src/source-links.js";
import { createQuotePageReader } from "./source-quote-pages.js";

vi.mock("playwright", () => ({ chromium: { launch: vi.fn() } }));
vi.mock("../../src/source-links.js", () => ({
  fetchSourceDocument: vi.fn(),
  SOURCE_TIMEOUT_MS: 10_000,
}));
beforeEach(() => vi.resetAllMocks());

function fixture(
  staticText: string,
  browserText: string,
  scripted: boolean | "noscript" = false,
  login = false,
) {
  const context = (text: string, dynamic: boolean) => {
    const page = {
      setContent: vi.fn(async () => undefined),
      goto: vi.fn(async () => ({ ok: () => true })),
      waitForFunction: vi.fn(async () => undefined),
      waitForLoadState: vi.fn(async () => undefined),
      url: vi.fn((): string => (login ? "https://example.com/login" : "https://example.com/page")),
      locator: (selector: string) => ({
        innerText: vi.fn(async () => text),
        count: vi.fn(async () =>
          selector.startsWith("script")
            ? Number(
                scripted === "noscript" ? selector.split(/,\s*/).includes("noscript") : scripted,
              )
            : dynamic
              ? Number(login)
              : 0,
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
  vi.mocked(fetchSourceDocument).mockResolvedValue({ kind: "html", html: "<body>本文</body>" });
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
    expect.objectContaining({ timeout: 10_000, waitUntil: "domcontentloaded" }),
  );
  expect(f.dynamicContext.page.waitForFunction).toHaveBeenCalled();
  expect(f.dynamicContext.page.waitForLoadState).not.toHaveBeenCalled();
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
it("noscript だけにある引用はブラウザーで確かめ、証拠にしない", async () => {
  const f = fixture("引用です。", "表示中の本文です。", "noscript");
  vi.mocked(fetchSourceDocument).mockResolvedValue({
    kind: "html",
    html: "<body><noscript>引用です。</noscript>表示中の本文です。</body>",
  });
  expect(await f.reader.read("https://example.com/page", ["引用です。"])).toEqual({
    text: "表示中の本文です。",
    method: "browser",
  });
  expect(f.dynamicContext.page.goto).toHaveBeenCalledOnce();
  await f.reader.close();
});
it("通信が続いても DOM の読み込みと引用の出現までで確認する", async () => {
  const f = fixture("読み込み中", "引用です。");
  f.dynamicContext.page.goto.mockImplementation(async (...args: unknown[]) => {
    if ((args[1] as { waitUntil: string }).waitUntil !== "domcontentloaded")
      throw new Error("networkidle timeout");
    return { ok: () => true };
  });
  expect(await f.reader.read("https://example.com/page", ["引用です。"])).toEqual({
    text: "引用です。",
    method: "browser",
  });
  expect(f.dynamicContext.page.waitForFunction).toHaveBeenCalledOnce();
  await f.reader.close();
});
it("候補が空ならブラウザーで通信が落ち着くまで待つ", async () => {
  const f = fixture("読み込み中", "描画後の本文", true);
  expect(await f.reader.read("https://example.com/page", [])).toEqual({
    text: "描画後の本文",
    method: "browser",
  });
  expect(f.dynamicContext.page.waitForLoadState).toHaveBeenCalledWith("networkidle", {
    timeout: 10_000,
  });
  expect(f.dynamicContext.page.waitForFunction).not.toHaveBeenCalled();
  await f.reader.close();
});
it("候補が空で通信の待機が時間切れになっても本文を返す", async () => {
  const f = fixture("読み込み中", "描画後の本文", true);
  f.dynamicContext.page.waitForLoadState.mockRejectedValueOnce(new Error("networkidle timeout"));
  expect(await f.reader.read("https://example.com/page", [])).toEqual({
    text: "描画後の本文",
    method: "browser",
  });
  await f.reader.close();
});
it("候補が空でも静的な本文を読めればページへ移動しない", async () => {
  const f = fixture("静的な本文", "使わない");
  expect(await f.reader.read("https://example.com/page", [])).toEqual({
    text: "静的な本文",
    method: "fetch",
  });
  expect(f.staticContext.page.goto).not.toHaveBeenCalled();
  expect(f.dynamicContext.page.goto).not.toHaveBeenCalled();
  expect(f.browser.newContext).toHaveBeenCalledOnce();
  expect(f.staticContext.page.waitForLoadState).not.toHaveBeenCalled();
  expect(f.dynamicContext.page.waitForLoadState).not.toHaveBeenCalled();
  await f.reader.close();
});
it.each(["http://localhost/private", "http://127.0.0.1/private", "file:///private"])(
  "公開でない転送先を拒む: %s",
  async (url) => {
    const f = fixture("読み込み中", "引用です。");
    f.dynamicContext.page.url.mockReturnValue(url);
    expect((await f.reader.read("https://example.com/page", ["引用です。"])).error).toContain(
      "公開の HTTP(S)",
    );
    expect(f.dynamicContext.page.waitForFunction).not.toHaveBeenCalled();
    await f.reader.close();
  },
);
it("引用を待つ間に公開でない URL へ移動した場合も拒む", async () => {
  const f = fixture("読み込み中", "引用です。");
  f.dynamicContext.page.waitForFunction.mockImplementation(async () => {
    f.dynamicContext.page.url.mockReturnValue("http://localhost/private");
  });
  expect((await f.reader.read("https://example.com/page", ["引用です。"])).error).toContain(
    "公開の HTTP(S)",
  );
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
  vi.mocked(fetchSourceDocument).mockResolvedValue({
    kind: "html",
    html: "<body>引用です。</body>",
  });
  vi.mocked(chromium.launch).mockRejectedValue(new Error("Chromium unavailable"));
  const reader = createQuotePageReader();
  expect((await reader.read("https://example.com/page", ["引用です。"])).error).toContain(
    "Chromium unavailable",
  );
  await expect(reader.close()).resolves.toBeUndefined();
});
it("PDF は本文を取り出し、ブラウザーを使わない", async () => {
  const { chromium: launcher } = await import("playwright");
  vi.mocked(fetchSourceDocument).mockResolvedValue({
    kind: "pdf",
    data: new TextEncoder().encode("%PDF-bad"),
  });
  const reader = createQuotePageReader();
  const page = await reader.read("https://example.com/a.pdf", ["x"]);
  expect(page.method).toBe("pdf");
  expect(page.error).toContain("PDF");
  expect(launcher.launch).not.toHaveBeenCalled();
  await reader.close();
});
