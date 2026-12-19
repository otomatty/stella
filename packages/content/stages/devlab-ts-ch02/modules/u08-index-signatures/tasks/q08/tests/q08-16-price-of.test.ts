// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { priceOf, quote } from "../src/q08-16-price-of";
test("問16 priceOf", () => {
  expect(priceOf({ りんご: 150 }, "りんご")).toBe(150);
  expect(() => priceOf({ りんご: 150 }, "メロン")).toThrow(Error);
  expectTypeOf(priceOf).parameters.toEqualTypeOf<[{ [item: string]: number }, string]>();
  expectTypeOf(priceOf).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(priceOf({ tea: 0 }, "tea")).toBe(0);
  expect(() => priceOf({}, "constructor")).toThrow(Error);
});

test("quote の確認", () => {
  expect(
    quote({ tea: 120, water: 0 }, [{ item: "tea", count: 2 }, { item: "water" }, { item: "tea" }]),
  ).toBe(360);
  expect(quote({ a: 5 }, [{ item: "a", count: 0 }])).toBe(0);
  expect(quote({}, [])).toBe(0);
  expect(() => quote({ a: 1 }, [{ item: "a" }, { item: "x" }])).toThrow(Error);
  expectTypeOf(quote).toEqualTypeOf<
    (
      prices: { [item: string]: number },
      lines: readonly { item: string; count?: number }[],
    ) => number
  >();
});
