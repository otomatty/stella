// このファイルは書き換えないでください
import source from "../src/q04-15-shorten.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { shorten, preview } from "../src/q04-15-shorten";
test("問15 shorten", () => {
  expect(shorten("TypeScript")).toBe("TypeS…");
  expect(shorten("TypeScript", 20)).toBe("TypeScript");
  expectTypeOf(shorten).parameters.toEqualTypeOf<[string, number?]>();
  expectTypeOf(shorten).returns.toEqualTypeOf<string>();
});

test("preview の確認", () => {
  expect(preview([" hello! ", " ", "x"])).toBe("hello… / x");
  expect(preview(["abcdef", "xy"], undefined, "")).toBe("abcde…xy");
  expect(preview(["A"], 0)).toBe("…");

  expectTypeOf(preview).toEqualTypeOf<
    (words: readonly string[], max?: number, separator?: string) => string
  >();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "shorten").params.filter((p) => p.type === "AssignmentPattern").length,
  ).toBe(1);
});
