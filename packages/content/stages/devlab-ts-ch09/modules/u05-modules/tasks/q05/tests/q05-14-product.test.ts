// このファイルは書き換えないでください
import source from "../src/q05-14-product.ts?raw";
import { bindings } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type Product, lowestPrices } from "../src/q05-14-product";
test("問14 Product", () => {
  expectTypeOf<Product>().toEqualTypeOf<{ name: string; price: number }>();
});

test("lowestPrices の確認", () => {
  expectTypeOf(lowestPrices).toEqualTypeOf<(products: readonly Product[]) => Map<string, number>>();
  expect([
    ...lowestPrices([
      { name: "b", price: 2 },
      { name: "a", price: 9 },
      { name: "b", price: 0 },
      { name: "b", price: 3 },
    ]),
  ]).toStrictEqual([
    ["b", 0],
    ["a", 9],
  ]);
  expect(lowestPrices([]).size).toBe(0);
  expect(() => lowestPrices([{ name: "x", price: -1 }])).toThrow(RangeError);
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of ["reexport type Product Product", "import type Product"]) {
    expect(actual, key).toContain(key);
  }
});
