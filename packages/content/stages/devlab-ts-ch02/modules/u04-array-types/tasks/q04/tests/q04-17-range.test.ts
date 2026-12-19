// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { range, openDays } from "../src/q04-17-range";
test("問17 range", () => {
  expect(range(2, 5)).toEqual([2, 3, 4]);
  expect(range(3, 3)).toEqual([]);
  expectTypeOf(range).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(range).returns.toEqualTypeOf<number[]>();
});

test("openDays の確認", () => {
  expect(openDays(0, 10, [2, 4])).toStrictEqual([1, 3, 5, 8, 9]);
  expect(openDays(5, 8, [])).toStrictEqual([5]);
  expect(openDays(1, 1, [])).toStrictEqual([]);
  expect(openDays(4, 2, [3])).toStrictEqual([]);
  expectTypeOf(openDays).toEqualTypeOf<
    (start: number, end: number, closed: readonly number[]) => number[]
  >();
});
