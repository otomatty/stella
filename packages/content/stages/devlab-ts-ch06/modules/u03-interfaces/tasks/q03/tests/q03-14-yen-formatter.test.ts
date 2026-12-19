// このファイルは書き換えないでください
import source from "../src/q03-14-yen-formatter.ts?raw";
import { contract, concrete } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { type PriceFormatter, YenFormatter, priceTotal } from "../src/q03-14-yen-formatter";

test("問14 YenFormatter", () => {
  const f: PriceFormatter = new YenFormatter();
  expect(f.format(1200)).toBe("1,200円");
});

test("priceTotal の確認", () => {
  expect(priceTotal([200, 600, 650], new YenFormatter(), 600)).toBe("1,250円");
  expect(priceTotal([10, 1], { format: (n) => `${n}pt` })).toBe("11pt");
  expect(priceTotal([], new YenFormatter())).toBe("0円");
  expectTypeOf(priceTotal).toEqualTypeOf<
    (prices: readonly number[], fmt: PriceFormatter, min?: number) => string
  >();
});

test("interface と実装・継承の宣言", () => {
  expect(contract(source, "PriceFormatter")).toBe(true);
  expect(concrete(source, "YenFormatter").interfaces).toContain("PriceFormatter");
});
