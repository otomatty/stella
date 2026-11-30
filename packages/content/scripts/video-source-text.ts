import { parseArgs } from "node:util";
import { fileURLToPath } from "node:url";
import { readSourceRegistry } from "../src/source-references.js";
import { closestSentence, containsQuote, type SourceRegistry } from "../src/video-sources.js";
import { createQuotePageReader, type QuotePageReader } from "./lib/source-quote-pages.js";

const contentRoot = fileURLToPath(new URL("..", import.meta.url));

export async function videoSourceText(
  args: string[],
  options: {
    registry?: SourceRegistry;
    reader?: QuotePageReader;
    log?: (message: string) => void;
  } = {},
): Promise<number> {
  const { values, positionals } = parseArgs({
    args: args[0] === "--" ? args.slice(1) : args,
    allowPositionals: true,
    options: {
      grep: { type: "string", multiple: true },
      quote: { type: "string", multiple: true },
    },
  });
  if (positionals.length !== 1)
    throw new Error(
      "使い方: video:source-text -- <出典ID> [--grep <語>]... [--quote <引用の候補>]...",
    );
  const ref = positionals[0];
  const source = (options.registry ?? readSourceRegistry(contentRoot)).get(ref);
  if (!source) throw new Error(`未登録の出典: ${ref}`);
  const log = options.log ?? console.info;
  const quotes = values.quote ?? [];
  const terms = (values.grep ?? []).map((term) => term.toLowerCase());
  const reader = options.reader ?? createQuotePageReader();
  try {
    const page = await reader.read(source.url, quotes);
    log(`URL: ${source.url}\n読み方: ${page.method}`);
    if (page.error) {
      log(`エラー: ${page.error}`);
      return 1;
    }
    if (terms.length || !quotes.length)
      for (const line of page.text.split(/\r?\n/)) {
        if (!line.trim()) continue;
        if (!terms.length || terms.some((term) => line.toLowerCase().includes(term))) log(line);
      }
    let failed = false;
    for (const quote of quotes) {
      const found = containsQuote(page.text, quote);
      log(`${found ? "一致" : "不一致"}: ${quote}`);
      if (!found) {
        failed = true;
        log(`近い文: ${closestSentence(page.text, quote) || "本文を取得できませんでした"}`);
      }
    }
    return failed ? 1 : 0;
  } finally {
    await reader.close();
  }
}

if (import.meta.main)
  videoSourceText(process.argv.slice(2))
    .then((code) => {
      process.exitCode = code;
    })
    .catch((error) => {
      console.error((error as Error).message);
      process.exitCode = 1;
    });
