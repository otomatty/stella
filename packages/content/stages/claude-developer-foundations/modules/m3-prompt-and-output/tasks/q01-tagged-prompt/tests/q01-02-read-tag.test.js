import { describe, expect, test } from "vitest";
import { readTag } from "../src/q01-02-read-tag.js";

describe("readTag", () => {
  test("タグの中身を、前後の空白を除いて返す", () => {
    const text =
      "確認しました。\n<answer>\n翌月 5 日までです。\n</answer>\n以上です。";
    expect(readTag(text, "answer")).toBe("翌月 5 日までです。");
  });

  test("同じタグが複数あれば、最初の中身を返す", () => {
    expect(readTag("<answer>A</answer><answer>B</answer>", "answer")).toBe("A");
  });

  test("タグがなければ null を返す", () => {
    expect(readTag("翌月 5 日までです。", "answer")).toBeNull();
  });

  test("閉じるタグがなければ null を返す", () => {
    expect(readTag("<answer>翌月 5 日まで", "answer")).toBeNull();
  });

  test("ほかのタグの中身は返さない", () => {
    expect(readTag("<quotes>引用</quotes>", "answer")).toBeNull();
  });
});
