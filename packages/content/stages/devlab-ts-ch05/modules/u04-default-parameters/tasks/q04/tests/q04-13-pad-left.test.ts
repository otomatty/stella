// このファイルは書き換えないでください
import source from "../src/q04-13-pad-left.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { padLeft, align } from "../src/q04-13-pad-left";
test("問13 padLeft", () => {
  expect(padLeft("ab")).toBe("   ab");
  expect(padLeft("7", 3, "0")).toBe("007");
  expectTypeOf(padLeft).parameters.toEqualTypeOf<[string, number?, string?]>();
  expectTypeOf(padLeft).returns.toEqualTypeOf<string>();
});

test("align の確認", () => {
  expect(align([" A ", "", "abcde"])).toStrictEqual(["...A", "abcde"]);
  expect(align(["x"], undefined, "0")).toStrictEqual(["000x"]);
  expect(align(["ab"], 0)).toStrictEqual(["ab"]);

  expectTypeOf(align).toEqualTypeOf<
    (words: readonly string[], width?: number, fill?: string) => string[]
  >();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "padLeft").params.filter((p) => p.type === "AssignmentPattern").length,
  ).toBe(2);
});
