// このファイルは書き換えないでください
import source from "../src/q03-16-age-label.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { ageLabel, badge } from "../src/q03-16-age-label";
test("問16 ageLabel", () => {
  expect(ageLabel(30)).toBe("30歳");
  expect(ageLabel()).toBe("年齢不明");
  expectTypeOf(ageLabel).parameters.toEqualTypeOf<[number?]>();
  expectTypeOf(ageLabel).returns.toEqualTypeOf<string>();
});

test("badge の確認", () => {
  expect(badge(" 星 ")).toBe("星さん（年齢不明）");
  expect(badge("月", 0, "")).toBe("月（0歳）");
  expect(badge("海", undefined, "様")).toBe("海様（年齢不明）");
  expect(() => badge(" ", 2)).toThrow(Error);
  expectTypeOf(badge).toEqualTypeOf<(name: string, age?: number, title?: string) => string>();
});

test("境界と組み合わせ", () => {
  expect(() => badge("A", -1)).toThrow(RangeError);
  expect(() => badge("A", 1.5)).toThrow(RangeError);
  expect(badge("B", 0, "")).toBe("B（0歳）");
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "ageLabel").params.filter((p) =>
      nodes(p, "Identifier").some((id) => Object.is(id, p) && id.optional === true),
    ).length,
  ).toBe(1);
});
