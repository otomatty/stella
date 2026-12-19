// このファイルは書き換えないでください
import source from "../src/q01-17-is-color.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { isColor, palette, COLORS } from "../src/q01-17-is-color";
test("問17 isColor", () => {
  expect(isColor("red")).toBe(true);
  expect(isColor("pink")).toBe(false);
  expectTypeOf(isColor).guards.toEqualTypeOf<"red" | "green" | "blue">();
});

test("palette の確認", () => {
  expectTypeOf(palette).toEqualTypeOf<
    (raw: readonly string[], reject: (s: string) => void) => (typeof COLORS)[number][]
  >();
  const bad: string[] = [];
  expect(
    palette([" Red ", "BLACK ", "blue", "red", "", "GREEN"], (x) => {
      bad.push(x);
    }),
  ).toStrictEqual(["red", "blue", "green"]);
  expect(bad).toStrictEqual(["BLACK ", ""]);
  expect(
    palette([], (x) => {
      bad.push(x);
    }),
  ).toStrictEqual([]);
  expect(isColor("RED")).toBe(false);
});

test("指定された型の作り方を確認する", () => {
  const tagsisColor = typeOperators(source, "isColor");
  expect(tagsisColor, "isColor").toContain("typeof COLORS");
});
