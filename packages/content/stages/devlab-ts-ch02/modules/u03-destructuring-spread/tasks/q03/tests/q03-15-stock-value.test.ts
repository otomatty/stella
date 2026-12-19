// このファイルは書き換えないでください
import source from "../src/q03-15-stock-value.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { stockValue, type Item, projectedValue } from "../src/q03-15-stock-value";
test("問15 stockValue", () => {
  expect(stockValue({ id: 1, name: "りんご", price: 150, stock: 12 })).toBe(1800);
  expectTypeOf(stockValue).parameters.toEqualTypeOf<[Item]>();
  expectTypeOf(stockValue).returns.toEqualTypeOf<number>();
});

test("projectedValue の確認", () => {
  expect(projectedValue({ id: 1, name: "米", price: 100, stock: 2 }, { arrival: 2 })).toBe(400);
  expect(projectedValue({ id: 1, name: "米", price: 100, stock: 2 }, { price: 0 })).toBe(0);
  expect(
    projectedValue(Object.freeze({ id: 2, name: "豆", price: 30, stock: 3 }), {
      price: 20,
      arrival: 1,
    }),
  ).toBe(80);
  expectTypeOf(projectedValue).toEqualTypeOf<
    (item: Item, change: { price?: number; arrival?: number }) => number
  >();
});

test("分割代入で取り出す", () => {
  const fn = declaration(source, "stockValue");
  expect(nodes(fn.params, "ObjectPattern").length).toBeGreaterThan(0);
});
