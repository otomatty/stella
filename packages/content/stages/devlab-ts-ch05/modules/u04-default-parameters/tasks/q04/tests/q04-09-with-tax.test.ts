// このファイルは書き換えないでください
import source from "../src/q04-09-with-tax.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { withTax } from "../src/q04-09-with-tax";
test("問9 withTax", () => {
  expect(withTax(1000)).toBe(1100);
  expect(withTax(1000, 0.08)).toBe(1080);
  expectTypeOf(withTax).parameters.toEqualTypeOf<[number, number?]>();
  expectTypeOf(withTax).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(withTax(150, 0)).toBe(150);
  expect(withTax(185, 0.1)).toBe(203);
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "withTax").params.filter((p) => p.type === "AssignmentPattern").length,
  ).toBe(1);
});
