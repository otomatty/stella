// このファイルは書き換えないでください
import source from "../src/q01-10-reverse-text.ts?raw";
import { declaration, nodes, updatedVariables } from "./syntax";
import { expect, test } from "vitest";
import { reverseText } from "../src/q01-10-reverse-text";
test("問10 reverseText", () => {
  expect(reverseText("abc")).toBe("cba");
  expect(reverseText("あいう")).toBe("ういあ");
  expect(reverseText("")).toBe("");
});

test("絵文字を1文字として扱う", () => {
  expect(reverseText("a🍎b")).toBe("b🍎a");
});

test("指定された変数と処理を reverseText で使う", () => {
  const body = declaration(source, "reverseText").body;
  expect(updatedVariables(body).size).toBeGreaterThanOrEqual(1);
  expect(nodes(body, "ForOfStatement").length).toBeGreaterThan(0);
});
