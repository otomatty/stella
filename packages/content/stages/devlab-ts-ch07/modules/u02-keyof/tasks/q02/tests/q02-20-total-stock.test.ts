// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { totalStock, type Product, stockReport, type NumericKey } from "../src/q02-20-total-stock";
test("問20 totalStock", () => {
  const products: Product[] = [
    { code: "A1", price: 150, stock: 3 },
    { code: "B2", price: 80, stock: 5 },
  ];
  expect(totalStock(products, "stock")).toBe(8);
  expect(totalStock(products, "price")).toBe(230);
  expectTypeOf(totalStock).parameters.toEqualTypeOf<[readonly Product[], "price" | "stock"]>();
  expectTypeOf(totalStock).returns.toEqualTypeOf<number>();
});

test("stockReport の確認", () => {
  expectTypeOf(stockReport).toEqualTypeOf<
    (
      products: readonly Product[],
      key: NumericKey,
      fields: readonly (keyof Product)[],
      labels: Record<keyof Product, string>,
      accept: (product: Product) => boolean,
    ) => { total: number; rows: string[] }
  >();
  const xs = Object.freeze([
    { code: "y", price: 50, stock: 2 },
    { code: "x", price: 100, stock: 0 },
    { code: "z", price: 50, stock: 4 },
  ]);
  const labels = { code: "品", price: "単価", stock: "数" };
  expect(stockReport(xs, "price", ["code", "price"], labels, (p) => p.stock > 0)).toStrictEqual({
    total: 100,
    rows: ["品=y, 単価=50", "品=z, 単価=50"],
  });
  expect(stockReport(xs, "stock", ["stock"], labels, () => true)).toStrictEqual({
    total: 6,
    rows: ["数=4", "数=2", "数=0"],
  });
  expect(stockReport(xs, "price", [], labels, () => false)).toStrictEqual({ total: 0, rows: [] });
  expect(totalStock([], "price")).toBe(0);
});
