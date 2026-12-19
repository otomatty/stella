// このファイルは書き換えないでください
import source from "../src/q05-16-price-of.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { priceOf, type Category, priceLines } from "../src/q05-16-price-of";
test("問16 priceOf", () => {
  expect(priceOf({ food: 300, drink: 150, other: 500 }, "drink")).toBe(150);
  expectTypeOf(priceOf).parameters.toEqualTypeOf<[Record<Category, number>, Category]>();
  expectTypeOf(priceOf).returns.toEqualTypeOf<number>();
});

test("priceLines の確認", () => {
  expect(
    priceLines({ food: 10, drink: 5, other: 0 }, [
      { category: "food", count: 2 },
      { category: "drink", count: 0 },
      { category: "other", count: 1 },
    ]),
  ).toStrictEqual([
    { category: "food", subtotal: 20 },
    { category: "other", subtotal: 0 },
  ]);
  expect(priceLines({ food: 10, drink: 5, other: 0 }, [])).toStrictEqual([]);
  expect(
    priceLines({ food: 10, drink: 5, other: 0 }, [{ category: "drink", count: 3 }]),
  ).toStrictEqual([{ category: "drink", subtotal: 15 }]);
  expectTypeOf(priceLines).toEqualTypeOf<
    (
      prices: Record<Category, number>,
      orders: readonly { category: Category; count: number }[],
    ) => { category: Category; subtotal: number }[]
  >();
});

test("指定された型の作り方を確認する", () => {
  const tagspriceOf = typeOperators(source, "priceOf");
  expect(tagspriceOf, "priceOf").toContain("Record");
});
