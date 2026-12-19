// このファイルは書き換えないでください
import source from "../src/q05-15-to-pairs.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { toPairs, topPairs } from "../src/q05-15-to-pairs";
test("問15 toPairs", () => {
  expect(toPairs({ a: 1, b: 2 })).toEqual([
    ["a", 1],
    ["b", 2],
  ]);
  expectTypeOf(toPairs).parameters.toEqualTypeOf<[Record<string, number>]>();
  expectTypeOf(toPairs).returns.toEqualTypeOf<[string, number][]>();
});

test("topPairs の確認", () => {
  expect(topPairs(Object.freeze({ a: 2, b: 1, c: 2 }), 2)).toStrictEqual([
    ["a", 2],
    ["c", 2],
  ]);
  expect(topPairs({ x: 3 }, 0)).toStrictEqual([]);
  expect(topPairs({}, 1)).toStrictEqual([]);
  expectTypeOf(topPairs).toEqualTypeOf<
    (record: Record<string, number>, n: number) => [string, number][]
  >();
});

test("指定された型の作り方を確認する", () => {
  const tagstoPairs = typeOperators(source, "toPairs");
  expect(tagstoPairs, "toPairs").toContain("Record");
});
