// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { countOf } from "../src/q06-04-count-of";
test("問4 countOf", () => {
  expect(countOf(["りんご", 3])).toBe(3);
  expectTypeOf(countOf).parameters.toEqualTypeOf<[[string, number]]>();
  expectTypeOf(countOf).returns.toEqualTypeOf<number>();
});

test("末尾の0をそのまま返す", () => {
  expect(countOf(["a", 0])).toBe(0);
  expect(countOf(["b", 8])).toBe(8);
});
