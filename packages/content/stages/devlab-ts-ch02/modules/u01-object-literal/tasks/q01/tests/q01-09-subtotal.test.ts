// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { subtotal, totalText } from "../src/q01-09-subtotal";
test("問9 subtotal", () => {
  expect(subtotal({ price: 150, quantity: 3 })).toBe(450);
  expectTypeOf(subtotal).parameters.toEqualTypeOf<[{ price: number; quantity: number }]>();
  expectTypeOf(subtotal).returns.toEqualTypeOf<number>();
});

test("数量0と単価0", () => {
  expect(subtotal({ price: 400, quantity: 0 })).toBe(0);
  expect(subtotal({ price: 0, quantity: 100 })).toBe(0);
  expect(subtotal({ price: 12, quantity: 11 })).toBe(132);
});

test("totalText の確認", () => {
  expect(totalText({ price: 399, quantity: 3 })).toBe("1,316円");
  expect(totalText({ price: 2, quantity: 0 })).toBe("0円");
  expect(totalText({ price: 9, quantity: 2 })).toBe("19円");
  expectTypeOf(totalText).toEqualTypeOf<(line: { price: number; quantity: number }) => string>();
});
