// このファイルは書き換えないでください
import source from "../src/q05-17-half.ts?raw";
import { bindings } from "./syntax";
import { type Product } from "../src/shared/q05-modules.lib";
import { expect, expectTypeOf, test } from "vitest";
import { half, sale } from "../src/q05-17-half";
test("問17 half", () => {
  expect(half(5)).toBe(2.5);
  expectTypeOf(half).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(half).returns.toEqualTypeOf<number>();
});

test("sale の確認", () => {
  expectTypeOf(sale).toEqualTypeOf<
    (items: readonly Product[], selected: ReadonlySet<string>) => Map<string, string>
  >();
  const products = [
    { name: "a", price: 11 },
    { name: "b", price: 100 },
    { name: "a", price: 40 },
  ];
  expect([...sale(products, new Set(["a"]))]).toStrictEqual([
    ["a", "6円"],
    ["b", "110円"],
  ]);
  expect(sale([], new Set()).size).toBe(0);
  expect(() => sale([{ name: "x", price: -1 }], new Set())).toThrow(RangeError);
  expect(half(0)).toBe(0);
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of [
    "arrow half",
    "import type Product",
    "import priceWithTax",
    "import formatYen",
  ]) {
    expect(actual, key).toContain(key);
  }
});
