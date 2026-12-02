import { describe, expect, test } from "vitest";
import { textOf } from "../src/q01-02-text-of.js";

describe("textOf", () => {
  test("テキストのブロックをすべてつなぐ", () => {
    const response = {
      content: [
        { type: "text", text: "注文 A-1024 は" },
        { type: "text", text: "明日届きます。" },
      ],
    };
    expect(textOf(response)).toBe("注文 A-1024 は明日届きます。");
  });

  test("テキスト以外のブロックは飛ばす", () => {
    const response = {
      content: [
        {
          type: "tool_use",
          id: "toolu_01",
          name: "find_order",
          input: { id: "A-1024" },
        },
        { type: "text", text: "確認します。" },
      ],
    };
    expect(textOf(response)).toBe("確認します。");
  });

  test("content が空なら空の文字列を返す", () => {
    expect(textOf({ content: [] })).toBe("");
  });
});
