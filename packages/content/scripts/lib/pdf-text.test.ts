import { expect, it, vi } from "vitest";
import { type FetchSource, fetchSourceDocument } from "../../src/source-links.js";
import { containsQuote } from "../../src/video-sources.js";
import { extractPdfText, joinWrappedLines } from "./pdf-text.js";

/** 1 ページ・Helvetica の最小の PDF。 */
function tinyPdf(lines: string[]): Uint8Array {
  const stream = `BT /F1 12 Tf 14 TL 20 100 Td ${lines.map((l) => `(${l}) Tj T*`).join(" ")} ET`;
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 150] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  ];
  let out = "%PDF-1.4\n";
  const offsets: number[] = [];
  objects.forEach((body, i) => {
    offsets.push(out.length);
    out += `${i + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xref = out.length;
  out += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const o of offsets) out += `${String(o).padStart(10, "0")} 00000 n \n`;
  out += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new TextEncoder().encode(out);
}
const response = (body: Uint8Array | string, type: string, headers: Record<string, string> = {}) =>
  new Response(body as BodyInit, { headers: { "content-type": type, ...headers } });

it("PDF の本文を取り出して引用と照合できる", async () => {
  const text = await extractPdfText(tinyPdf(["Passing score 720", "on a scale"]));
  expect(containsQuote(text, "Passing score 720 on a scale")).toBe(true);
});
it("和文の折り返しの改行だけを消す", () => {
  expect(joinWrappedLines("記載されていま\nす\nabc\ndef")).toBe("記載されていますabc\ndef");
});
it("PDF は content-type で受け取り、HTML と区別する", async () => {
  const pdf = tinyPdf(["x"]);
  const fetcher: FetchSource = vi.fn(async () => response(pdf, "application/pdf"));
  const doc = await fetchSourceDocument("https://example.com/a.pdf", fetcher);
  expect(doc.kind).toBe("pdf");
  const html = await fetchSourceDocument("https://example.com/", async () =>
    response("<p>a</p>", "text/html"),
  );
  expect(html).toEqual({ kind: "html", html: "<p>a</p>" });
});
it("大きすぎる PDF・PDF でない本文・非公開 URL を断る", async () => {
  await expect(
    fetchSourceDocument(
      "https://example.com/a.pdf",
      async () => response(tinyPdf(["x"]), "application/pdf"),
      10_000,
      10,
    ),
  ).rejects.toThrow("大きすぎ");
  await expect(
    fetchSourceDocument("https://example.com/a.pdf", async () =>
      response("not pdf", "application/pdf"),
    ),
  ).rejects.toThrow("PDF として読めません");
  const fetcher = vi.fn();
  await expect(fetchSourceDocument("https://example.com/private/a.pdf", fetcher)).rejects.toThrow(
    "公開",
  );
  expect(fetcher).not.toHaveBeenCalled();
  await expect(
    fetchSourceDocument(
      "https://example.com/a.pdf",
      async () =>
        new Response(null, {
          status: 302,
          headers: { location: "https://example.com/private/x.pdf" },
        }),
    ),
  ).rejects.toThrow("公開");
});
