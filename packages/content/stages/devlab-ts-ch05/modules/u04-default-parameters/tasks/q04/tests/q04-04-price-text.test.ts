// このファイルは書き換えないでください
import source from "../src/q04-04-price-text.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { priceText } from "../src/q04-04-price-text";
test("問4 priceText", () => {
  expect(priceText(1200)).toBe("1,200円");
  expect(priceText(1200, "ドル")).toBe("1,200ドル");
  expectTypeOf(priceText).parameters.toEqualTypeOf<[number, string?]>();
  expectTypeOf(priceText).returns.toEqualTypeOf<string>();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "priceText").params.filter((p) => p.type === "AssignmentPattern").length,
  ).toBe(1);
});
