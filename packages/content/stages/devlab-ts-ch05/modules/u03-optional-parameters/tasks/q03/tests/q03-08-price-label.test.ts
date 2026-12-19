// このファイルは書き換えないでください
import source from "../src/q03-08-price-label.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { priceLabel } from "../src/q03-08-price-label";
test("問8 priceLabel", () => {
  expect(priceLabel(1200)).toBe("1,200円");
  expect(priceLabel(1200, "ドル")).toBe("1,200ドル");
  expectTypeOf(priceLabel).parameters.toEqualTypeOf<[number, string?]>();
  expectTypeOf(priceLabel).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(priceLabel(0, "")).toBe("0");
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "priceLabel").params.filter((p) =>
      nodes(p, "Identifier").some((id) => Object.is(id, p) && id.optional === true),
    ).length,
  ).toBe(1);
});
