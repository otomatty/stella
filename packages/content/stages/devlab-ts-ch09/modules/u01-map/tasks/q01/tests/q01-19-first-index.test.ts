// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { firstIndex, repeated } from "../src/q01-19-first-index";
test("問19 firstIndex", () => {
  expect([...firstIndex(["a", "b", "a", "c"]).entries()]).toEqual([
    ["a", 0],
    ["b", 1],
    ["c", 3],
  ]);
  expectTypeOf(firstIndex).returns.toEqualTypeOf<Map<string, number>>();
});

test("repeated の確認", () => {
  expect(repeated(Object.freeze(["b", "a", "a", "c", "b", "c", "c"]), 2)).toStrictEqual([
    { word: "c", first: 3, count: 3 },
    { word: "b", first: 0, count: 2 },
    { word: "a", first: 1, count: 2 },
  ]);
  expect(repeated(["", ""], 2)).toStrictEqual([{ word: "", first: 0, count: 2 }]);
  expect(repeated([], 0)).toStrictEqual([]);
  expectTypeOf(repeated).toEqualTypeOf<
    (words: readonly string[], min: number) => { word: string; first: number; count: number }[]
  >();
});
