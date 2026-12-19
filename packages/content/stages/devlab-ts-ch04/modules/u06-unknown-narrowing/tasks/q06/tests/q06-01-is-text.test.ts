// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isText } from "../src/q06-01-is-text";
test("問1 isText", () => {
  expect(isText("a")).toBe(true);
  expect(isText(1)).toBe(false);
  expectTypeOf(isText).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(isText).returns.toEqualTypeOf<boolean>();
});

test("空の文字列と数字を区別する", () => {
  expect(isText("")).toBe(true);
  expect(isText(0)).toBe(false);
  expect(isText([])).toBe(false);
});
