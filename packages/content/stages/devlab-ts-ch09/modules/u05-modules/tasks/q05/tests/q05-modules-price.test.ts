import source from "../src/q05-modules-price.ts?raw";
import { bindings } from "./syntax";
import { expectTypeOf, describe, expect, test } from "vitest";
import { TAX_RATE, priceWithTax, linePrice } from "../src/q05-modules-price";

describe("q05-modules-price.ts", () => {
  test("TAX_RATE と priceWithTax", () => {
    expect(TAX_RATE).toBe(0.1);
    expect(priceWithTax(100)).toBe(110);
  });
});

test("linePrice の確認", () => {
  expect(linePrice(5, 2)).toBe(12);
  expect(linePrice(0, 1)).toBe(0);
  expect(() => linePrice(5, 0)).toThrow(RangeError);
  expect(() => linePrice(1.1, 1)).toThrow(RangeError);
  expect(() => linePrice(-1, 2)).toThrow(RangeError);
  expectTypeOf(linePrice).toEqualTypeOf<(price: number, quantity: number) => number>();
  expect(priceWithTax(0)).toBe(0);
  expect(priceWithTax(5)).toBe(6);
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of ["export TAX_RATE", "export priceWithTax", "export linePrice"]) {
    expect(actual, key).toContain(key);
  }
});
