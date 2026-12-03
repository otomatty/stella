import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { ExplanationMarkdown } from "./ExplanationMarkdown";

function renderExplanation(children: string) {
  return renderToStaticMarkup(createElement(ExplanationMarkdown, { children }));
}

it("正解の説明と復習先を別々の段落にし、誤答の説明を箇条書きにする", () => {
  const html = renderExplanation(
    "正解の仕組み。\n\n- 出力の上限を上げる\n- 非ストリーミングに切り替える\n\n復習先。",
  );
  expect(html).toMatch(
    /<p>正解の仕組み。<\/p>\s*<ul\b[^>]*>\s*<li>出力の上限を上げる<\/li>\s*<li>非ストリーミングに切り替える<\/li>\s*<\/ul>\s*<p>復習先。<\/p>/,
  );
});

it("番号付きリストの開始番号を保つ", () => {
  const html = renderExplanation("3. 手順 A\n4. 手順 B");
  expect(html).toMatch(/<ol\b[^>]*start="3"[^>]*>\s*<li>手順 A<\/li>\s*<li>手順 B<\/li>\s*<\/ol>/);
});

it("型の山括弧を文字として残し、行内の装飾を描画する", () => {
  const html = renderExplanation("`Array<number>` と Array<String> と **太字** と *強調*");
  expect(html).toMatch(/<code\b[^>]*>Array&lt;number&gt;<\/code>/);
  expect(html).toContain("Array&lt;String&gt;");
  expect(html).toContain("<strong>太字</strong>");
  expect(html).toContain("<em>強調</em>");
});

it("生の HTML を要素として描画しない", () => {
  const html = renderExplanation("<script>example()</script>\n\n本文に <em>HTML</em> を混ぜる。");
  expect(html).not.toMatch(/<(?:script|em)\b/);
  expect(html).toContain("&lt;script&gt;example()&lt;/script&gt;");
});

it("見出し・リンク・画像を要素として描画しない", () => {
  const html = renderExplanation(
    "# 見出し\n\n[リンク](https://example.com) ![画像](https://example.com/image.png)",
  );
  expect(html).not.toMatch(/<(?:h[1-6]|a|img)\b/);
  expect(html).toContain("リンク");
});

it("1 段落の解説は 1 つの p で描画する", () => {
  expect(renderExplanation("正解の説明。")).toMatch(/^<div\b[^>]*><p>正解の説明。<\/p><\/div>$/);
});
