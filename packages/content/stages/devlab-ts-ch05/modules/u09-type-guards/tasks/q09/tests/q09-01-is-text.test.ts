// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isText } from "../src/q09-01-is-text";
test("問1 isText", () => {
  expect(isText("a")).toBe(true);
  expect(isText(1)).toBe(false);
  expectTypeOf(isText).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(isText).guards.toEqualTypeOf<string>();
});

test("型ガードで空文字も残した文字列配列を作れる", () => {
  const inputs: unknown[] = ["", false, null, "空", 1, undefined];
  const texts = inputs.filter(isText);
  expectTypeOf(texts).toEqualTypeOf<string[]>();
  expect(texts).toStrictEqual(["", "空"]);
});
