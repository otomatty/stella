// このファイルは書き換えないでください
import source from "../src/q05-20-count-letters.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { countLetters, frequent, type Letter } from "../src/q05-20-count-letters";
test("問20 countLetters", () => {
  expect(countLetters("aab")).toEqual({ a: 2, b: 1 });
  expect(countLetters("")).toEqual({});
  expectTypeOf(countLetters).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(countLetters).returns.toEqualTypeOf<Record<string, number>>();
});

test("frequent の確認", () => {
  expect(frequent(["9a2", "a🌸🌸", "a"], { min: 2 })).toStrictEqual([
    { char: "a", count: 3 },
    { char: "🌸", count: 2 },
  ]);
  expect(frequent(["92", "a"], { limit: 2 })).toStrictEqual([
    { char: "9", count: 1 },
    { char: "2", count: 1 },
  ]);
  expect(frequent(["a"], { limit: 0 })).toStrictEqual([]);
  expect(frequent([], {})).toStrictEqual([]);
  expectTypeOf(frequent).toEqualTypeOf<
    (
      texts: readonly string[],
      options: Partial<{ min: number; limit: number }>,
    ) => Pick<Letter, "char" | "count">[]
  >();
  expect(countLetters("🌸🌸")).toStrictEqual({ "🌸": 2 });
});

test("指定された型の作り方を確認する", () => {
  const tagscountLetters = typeOperators(source, "countLetters");
  expect(tagscountLetters, "countLetters").toContain("Record");
});
