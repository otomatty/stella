// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { order2, interval } from "../src/q06-13-order2";
test("問13 order2", () => {
  expect(order2(5, 2)).toEqual([2, 5]);
  expect(order2(1, 3)).toEqual([1, 3]);
  expectTypeOf(order2).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(order2).returns.toEqualTypeOf<[number, number]>();
});

test("interval の確認", () => {
  expect(interval(3, -2)).toStrictEqual([-2, 3, 5]);
  expect(interval(2, 2)).toStrictEqual([2, 2, 0]);
  expectTypeOf(interval).toEqualTypeOf<(a: number, b: number) => [number, number, number]>();
});
