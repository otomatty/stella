// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { assertText, appendText } from "../src/q09-14-assert-text";
test("問14 assertText", () => {
  expect(() => {
    assertText(1);
  }).toThrow("文字列ではありません");
  expect(() => {
    assertText("a");
  }).not.toThrow();
  expectTypeOf(assertText).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(assertText).asserts.toEqualTypeOf<string>();
});

test("appendText の確認", () => {
  expectTypeOf(appendText).toEqualTypeOf<(target: string[], value: unknown) => void>();
  const list = ["前"];
  appendText(list, " 海 ");
  appendText(list, "  ");
  expect(list).toStrictEqual(["前", "海"]);
  expect(() => {
    appendText(list, 1);
  }).toThrow("文字列ではありません");
  expect(list).toStrictEqual(["前", "海"]);
});
