// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { lengthOf } from "../src/q06-02-length-of";
test("問2 lengthOf", () => {
  expect(lengthOf("abc")).toBe(3);
  expect(lengthOf([1, 2, 3])).toBe(3);
  expect(lengthOf(42)).toBe(0);
  expectTypeOf(lengthOf).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(lengthOf).returns.toEqualTypeOf<number>();
});

test("length を持つだけのオブジェクトは除く", () => {
  expect(lengthOf({ length: 4 })).toBe(0);
  expect(lengthOf(Object.freeze([null, 0, ""]))).toBe(3);
  expect(lengthOf(null)).toBe(0);
});
