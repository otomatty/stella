import { chromium, type Browser } from "playwright";
import { isPublicSourceUrl } from "../../../shared/src/tasks/source-reference.js";
import { fetchSourceDocument, SOURCE_TIMEOUT_MS } from "../../src/source-links.js";
import { containsQuote } from "../../src/video-sources.js";
import { chromiumExecutableOptions } from "./chromium-options.js";
import { extractPdfText } from "./pdf-text.js";

export interface QuotePage {
  text: string;
  method: "fetch" | "browser" | "pdf";
  error?: string;
}
export interface QuotePageReader {
  read(url: string, quotes: readonly string[]): Promise<QuotePage>;
  close(): Promise<void>;
}

class PdfReadError extends Error {}

/** HTML はスクリプトを無効にした DOM で読む。CSS・script が表示を変えるページは実際に開く。 */
export function createQuotePageReader(): QuotePageReader {
  let browser: Promise<Browser> | undefined;
  const getBrowser = () =>
    (browser ??= chromium.launch({ headless: true, ...chromiumExecutableOptions() }));
  return {
    async read(url, quotes) {
      if (!isPublicSourceUrl(url))
        return { text: "", method: "fetch", error: "公開の HTTP(S) URL ではありません" };
      let staticText = "";
      try {
        const doc = await fetchSourceDocument(url);
        if (doc.kind === "pdf") {
          const text = await extractPdfText(doc.data).catch((error: Error) => {
            throw new PdfReadError(`PDF を読めません: ${error.message}`);
          });
          if (!text.trim()) throw new PdfReadError("PDF に本文がありません");
          return { text, method: "pdf" };
        }
        const html = doc.html;
        const context = await (await getBrowser()).newContext({ javaScriptEnabled: false });
        try {
          // setContent から画像・CSS・iframe 等の通信を起こさない。
          await context.route("**/*", (route) => route.abort());
          const page = await context.newPage();
          await page.setContent(html, {
            waitUntil: "domcontentloaded",
            timeout: SOURCE_TIMEOUT_MS,
          });
          // biome-ignore lint/performance/useDomNodeTextContent: 非表示の文字を引用の証拠にしないため innerText が必要。
          staticText = await page.locator("body").innerText({ timeout: SOURCE_TIMEOUT_MS });
          const changesVisibility = await page
            .locator("script, noscript, link[rel=stylesheet], input[type=password]")
            .count();
          if (!changesVisibility && quotes.every((quote) => containsQuote(staticText, quote)))
            return { text: staticText, method: "fetch" };
        } finally {
          await context.close();
        }
      } catch (error) {
        if (error instanceof PdfReadError)
          return { text: "", method: "pdf", error: `確かめられませんでした: ${error.message}` };
        // アクセス拒否・通信失敗もブラウザーで一度確かめ、失敗は記録する。
      }
      try {
        // 保存された認証情報のない新しい context。ログインが必要な資料を通さない。
        const context = await (await getBrowser()).newContext();
        try {
          const page = await context.newPage();
          const response = await page.goto(url, {
            waitUntil: "domcontentloaded",
            timeout: SOURCE_TIMEOUT_MS,
          });
          if (!response?.ok())
            throw new Error(`公開ページを開けません (HTTP ${response?.status() ?? "不明"})`);
          if (!isPublicSourceUrl(page.url()))
            throw new Error("転送先は公開の HTTP(S) URL ではありません");
          try {
            if (quotes.length === 0) {
              await page.waitForLoadState("networkidle", { timeout: SOURCE_TIMEOUT_MS });
            } else {
              await page.waitForFunction(
                (expected) => {
                  const normalize = (s: string) => s.normalize("NFKC").replace(/\s+/gu, " ").trim();
                  // biome-ignore lint/performance/useDomNodeTextContent: 描画された本文だけを照合する。
                  const text = normalize(document.body?.innerText ?? "");
                  return expected.every((quote) => text.includes(normalize(quote)));
                },
                [...quotes],
                { timeout: SOURCE_TIMEOUT_MS },
              );
            }
          } catch {
            // 引用が無い場合も本文を返して近い文を報告する。
          }
          if (!isPublicSourceUrl(page.url()))
            throw new Error("転送先は公開の HTTP(S) URL ではありません");
          if (
            (await page.locator("input[type=password]:visible").count()) ||
            /\/(?:login|sign-in|signin)(?:[/?#]|$)/i.test(page.url())
          )
            throw new Error("認証が必要なページです");
          // biome-ignore lint/performance/useDomNodeTextContent: 非表示の文字を引用の証拠にしないため innerText が必要。
          const text = await page.locator("body").innerText({ timeout: SOURCE_TIMEOUT_MS });
          if (!text.trim()) throw new Error("ページの本文がありません");
          return { text, method: "browser" };
        } finally {
          await context.close();
        }
      } catch (error) {
        return {
          text: staticText,
          method: "browser",
          error: `確かめられませんでした: ${(error as Error).message}`,
        };
      }
    },
    async close() {
      // launch 自体の失敗は read の unavailable に記録済み。
      const opened = await browser?.catch(() => undefined);
      if (opened) await opened.close();
    },
  };
}
