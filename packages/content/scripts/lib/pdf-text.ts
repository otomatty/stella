import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

/**
 * PDF の本文をページ順に取り出す。PDF の中のスクリプト・フォント・外部資源は使わない。
 * 行末で切れた文字列は連結し、和文の語の途中の改行や空白を引用の照合に持ち込まない。
 */
export async function extractPdfText(data: Uint8Array): Promise<string> {
  const task = getDocument({
    data: data.slice(),
    useSystemFonts: false,
    disableFontFace: true,
    enableXfa: false,
    stopAtErrors: false,
    verbosity: 0,
  });
  const pdf = await task.promise;
  try {
    const pages: string[] = [];
    for (let n = 1; n <= pdf.numPages; n++) {
      const page = await pdf.getPage(n);
      const content = await page.getTextContent();
      let text = "";
      for (const item of content.items) {
        if (!("str" in item)) continue;
        text += item.str;
        text += item.hasEOL ? "\n" : "";
      }
      pages.push(text);
      page.cleanup();
    }
    return pages.map(joinWrappedLines).join("\n\n");
  } finally {
    await task.destroy();
  }
}

const CJK =
  /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\u3000-\u303f\uff00-\uffef\u2e80-\u2fdf]/u;
/** 折り返しの改行は、和文が前後のどちらかにあるときだけ消す (欧文は語の区切りとして残す)。 */
export function joinWrappedLines(text: string): string {
  return text.replace(/(.)\n(?=(.))/gu, (whole, before: string, after: string) =>
    CJK.test(before) || CJK.test(after) ? before : whole,
  );
}
