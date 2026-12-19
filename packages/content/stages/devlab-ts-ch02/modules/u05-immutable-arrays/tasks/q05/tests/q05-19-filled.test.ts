// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { filled, fixedWidth } from "../src/q05-19-filled";
test("問19 filled", () => {
  expect(filled(3, 0)).toEqual([0, 0, 0]);
  expect(filled(0, 7)).toEqual([]);
  expectTypeOf(filled).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(filled).returns.toEqualTypeOf<number[]>();
});

test("fixedWidth の確認", () => {
  expect(fixedWidth(Object.freeze([2]), 3, {})).toStrictEqual([2, -1, -1]);
  expect(fixedWidth([3, 4, 5], 2, {})).toStrictEqual([3, 4]);
  expect(fixedWidth([], 2, { pad: 0 })).toStrictEqual([0, 0]);
  expect(fixedWidth([1, 2], 0, {})).toStrictEqual([]);
  expectTypeOf(fixedWidth).toEqualTypeOf<
    (numbers: readonly number[], size: number, options: { pad?: number }) => number[]
  >();
  const input = [1, 2];
  expect(fixedWidth(input, 2, {})).not.toBe(input);
});
