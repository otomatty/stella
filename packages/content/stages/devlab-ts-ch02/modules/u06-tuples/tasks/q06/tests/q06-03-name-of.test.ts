// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { nameOf } from "../src/q06-03-name-of";
test("問3 nameOf", () => {
  expect(nameOf(["りんご", 3])).toBe("りんご");
  expectTypeOf(nameOf).parameters.toEqualTypeOf<[[string, number]]>();
  expectTypeOf(nameOf).returns.toEqualTypeOf<string>();
});

test("先頭の空文字を残す", () => {
  expect(nameOf(["", 2])).toBe("");
  expect(nameOf(["abc", 0])).toBe("abc");
});
