// このファイルは書き換えないでください
import source from "../src/q05-19-tax-label.ts?raw";
import { bindings } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { taxLabel, dailySales } from "../src/q05-19-tax-label";
test("問19 taxLabel", () => {
  expect(taxLabel()).toBe("消費税 10%");
  expectTypeOf(taxLabel).parameters.toEqualTypeOf<[]>();
  expectTypeOf(taxLabel).returns.toEqualTypeOf<string>();
});

test("dailySales の確認", () => {
  expectTypeOf(dailySales).toEqualTypeOf<
    (rows: readonly { at: Date; id: string; price: number }[]) => Map<string, string>
  >();
  const at = new Date(2024, 1, 29);
  const rows = [
    { at, id: "b", price: 5 },
    { at, id: "b", price: 50 },
    { at, id: "c", price: 5 },
    { at: new Date(2024, 2, 1), id: "b", price: 1000 },
  ];
  expect([...dailySales(rows)]).toStrictEqual([
    ["2024-02-29", "12円（消費税 10%）"],
    ["2024-03-01", "1,100円（消費税 10%）"],
  ]);
  expect(() => dailySales([{ at: new Date(NaN), id: "x", price: 2 }])).toThrow(RangeError);
  expect(() => dailySales([{ at, id: "a", price: -1 }])).toThrow(RangeError);
  expect(dailySales([]).size).toBe(0);
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of ["import TAX_RATE", "import priceWithTax", "import formatYen"]) {
    expect(actual, key).toContain(key);
  }
});
