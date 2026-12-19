// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { sumEvenIndex, alternatingTotal } from "../src/q04-19-sum-even-index";
test("問19 sumEvenIndex", () => {
  expect(sumEvenIndex([1, 2, 3, 4, 5])).toBe(9);
  expect(sumEvenIndex([])).toBe(0);
  expectTypeOf(sumEvenIndex).parameters.toEqualTypeOf<[readonly number[]]>();
  expectTypeOf(sumEvenIndex).returns.toEqualTypeOf<number>();
});

test("alternatingTotal の確認", () => {
  expect(
    alternatingTotal([
      { price: 10, count: 2 },
      { price: 3 },
      { price: 8 },
      { price: 20, count: 0 },
    ]),
  ).toStrictEqual({ even: 28, odd: 3 });
  expect(alternatingTotal([])).toStrictEqual({ even: 0, odd: 0 });
  expect(alternatingTotal([{ price: 5 }])).toStrictEqual({ even: 5, odd: 0 });
  expectTypeOf(alternatingTotal).toEqualTypeOf<
    (lines: readonly { price: number; count?: number }[]) => { even: number; odd: number }
  >();
});
