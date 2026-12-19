// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { partial, makeFold } from "../src/q08-19-partial";
test("問19 partial", () => {
  expect(partial((a, b) => a - b, 10)(3)).toBe(7);
  expectTypeOf(partial).parameters.toEqualTypeOf<[(a: number, b: number) => number, number]>();
  expectTypeOf(partial).returns.toEqualTypeOf<(b: number) => number>();
});

test("makeFold の確認", () => {
  expectTypeOf(makeFold).toEqualTypeOf<
    (fn: (total: number, value: number) => number, start: number) => (...values: number[]) => number
  >();
  const a = makeFold((x, y) => x - y, 10);
  const b = makeFold((x, y) => x * y, 2);
  expect(a(2, 3)).toBe(5);
  expect(b(2, 4)).toBe(16);
  expect(a()).toBe(5);
  expect(a(-1)).toBe(6);
  expect(b()).toBe(16);
});
