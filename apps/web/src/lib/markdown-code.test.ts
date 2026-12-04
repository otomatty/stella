import type { ExtraProps } from "react-markdown";
import { describe, expect, it } from "vitest";
import { markdownCode } from "./markdown-code";

type Element = NonNullable<ExtraProps["node"]>;

function pre(properties: Element["properties"], ...parts: string[]): Element {
  return {
    type: "element",
    tagName: "pre",
    properties: {},
    children: [
      {
        type: "element",
        tagName: "code",
        properties,
        children: parts.map((value) => ({ type: "text", value })),
      },
    ],
  };
}

describe("Markdown のコードブロック", () => {
  it("フェンスの言語を読み、複数のテキストを順番どおり連結する", () => {
    expect(
      markdownCode(pre({ className: ["example", "language-html"] }, "  <p>文字</p>", "\n\n")),
    ).toEqual({ code: "  <p>文字</p>\n", language: "html" });
  });

  it("言語のないブロックと空のブロックを読み取る", () => {
    expect(markdownCode(pre({}, "  x\n  y\n"))).toEqual({ code: "  x\n  y", language: undefined });
    expect(markdownCode(pre({ className: ["language-ts"] }))).toEqual({ code: "", language: "ts" });
  });

  it("コード要素のない pre は変換しない", () => {
    expect(
      markdownCode({ ...pre({}), children: [{ type: "text", value: "メモ" }] }),
    ).toBeUndefined();
    expect(markdownCode(undefined)).toBeUndefined();
  });
});
