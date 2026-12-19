// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { canBuy, canOrder } from "../src/q06-16-can-buy";
test("問16 canBuy", () => {
  expect(canBuy(1000, 800, true)).toBe(true);
  expect(canBuy(1000, 800, false)).toBe(false);
  expect(canBuy(500, 800, true)).toBe(false);
  expectTypeOf(canBuy).parameters.toEqualTypeOf<[number, number, boolean]>();
  expectTypeOf(canBuy).returns.toEqualTypeOf<boolean>();
});

test("canOrder の確認", () => {
  expect(canOrder("水", 3, 80, 240, 3)).toBe(true);
  expect(canOrder(" ", 1, 1, 5, 1)).toBe(false);
  expect(canOrder("水", 2, 80, 159, 2)).toBe(false);
  expect(canOrder("水", 2, 80, 200, 1)).toBe(false);
  expect(canOrder("水", 0, 20, 80, 1)).toBe(false);
  expect(canOrder("水", 1, -1, 10, 2)).toBe(false);
  expectTypeOf(canOrder).toEqualTypeOf<
    (item: string, count: number, price: number, money: number, available: number) => boolean
  >();
});
