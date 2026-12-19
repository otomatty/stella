// このファイルは書き換えないでください
import source from "../src/q06-06-price-text.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { priceText } from "../src/q06-06-price-text";
test("問6 priceText", () => {
  expect(priceText({ price: 1200 })).toBe("1,200円");
  expect(priceText({ price: 5, currency: "ドル" })).toBe("5ドル");
  expectTypeOf(priceText).parameters.toEqualTypeOf<[{ price: number; currency?: string }]>();
  expectTypeOf(priceText).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(priceText({ price: 0, currency: "" })).toBe("0");
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "priceText").params.filter((p) => p.type === "ObjectPattern").length,
  ).toBeGreaterThanOrEqual(1);
});
