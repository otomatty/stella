// このファイルは書き換えないでください
import source from "../src/q05-17-order-total.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { orderTotal, type Category, combined } from "../src/q05-17-order-total";
test("問17 orderTotal", () => {
  expect(orderTotal({ food: 300, drink: 150, other: 500 }, { food: 2 })).toBe(600);
  expect(orderTotal({ food: 300, drink: 150, other: 500 }, { food: 1, drink: 2 })).toBe(600);
  expect(orderTotal({ food: 300, drink: 150, other: 500 }, {})).toBe(0);
  expectTypeOf(orderTotal).parameters.toEqualTypeOf<
    [Record<Category, number>, Partial<Record<Category, number>>]
  >();
  expectTypeOf(orderTotal).returns.toEqualTypeOf<number>();
});

test("combined の確認", () => {
  expect(
    combined({ food: 10, drink: 5, other: 0 }, { food: 2 }, { food: 1, other: 3 }, { drink: 2 }),
  ).toStrictEqual({ counts: { food: 3, drink: 2, other: 3 }, total: 40 });
  expect(combined({ food: 10, drink: 5, other: 0 })).toStrictEqual({
    counts: { food: 0, drink: 0, other: 0 },
    total: 0,
  });
  expect(combined({ food: 10, drink: 5, other: 0 }, { drink: 3 })).toStrictEqual({
    counts: { food: 0, drink: 3, other: 0 },
    total: 15,
  });
  expectTypeOf(combined).toEqualTypeOf<
    (
      prices: Record<Category, number>,
      ...orders: Partial<Record<Category, number>>[]
    ) => { counts: Record<Category, number>; total: number }
  >();
});

test("指定された型の作り方を確認する", () => {
  const tagsorderTotal = typeOperators(source, "orderTotal");
  expect(tagsorderTotal, "orderTotal").toContain("Record");
  expect(tagsorderTotal, "orderTotal").toContain("Partial");
});
