// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { priceText, type Price, linePrice } from "../src/q01-11-price-text";
test("問11 priceText", () => {
  expectTypeOf<Price>().toEqualTypeOf<number | "非売品">();
  expect(priceText(1200)).toBe("1,200円");
  expect(priceText("非売品")).toBe("非売品");
  expectTypeOf(priceText).parameters.toEqualTypeOf<[Price]>();
  expectTypeOf(priceText).returns.toEqualTypeOf<string>();
});

test("linePrice の確認", () => {
  expect(linePrice(500, 3)).toBe("1,500円");
  expect(linePrice(0, 3)).toBe("0円");
  expect(linePrice("非売品", 0)).toBe("非売品");
  expectTypeOf(linePrice).toEqualTypeOf<(unit: Price, count: number) => string>();
});
