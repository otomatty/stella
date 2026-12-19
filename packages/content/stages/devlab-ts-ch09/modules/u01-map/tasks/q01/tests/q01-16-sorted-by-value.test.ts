// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { sortedByValue, podium } from "../src/q01-16-sorted-by-value";
test("問16 sortedByValue", () => {
  const scores = new Map([
    ["a", 1],
    ["b", 3],
    ["c", 1],
  ]);
  expect(sortedByValue(scores)).toEqual([
    ["b", 3],
    ["a", 1],
    ["c", 1],
  ]);
  expectTypeOf(sortedByValue).parameters.toEqualTypeOf<[Map<string, number>]>();
  expectTypeOf(sortedByValue).returns.toEqualTypeOf<[string, number][]>();
});

test("podium の確認", () => {
  expect(
    podium(
      new Map<string, number>([
        ["b", 0],
        ["a", 2],
        ["c", 2],
      ]),
      1,
    ),
  ).toStrictEqual([{ place: 1, names: ["a", "c"], score: 2 }]);
  expect(
    podium(
      new Map<string, number>([
        ["a", 3],
        ["b", -2],
        ["x", 0],
      ]),
      2,
    ),
  ).toStrictEqual([
    { place: 1, names: ["a"], score: 3 },
    { place: 2, names: ["x"], score: 0 },
  ]);
  expect(
    podium(
      new Map<string, number>([
        ["b", 0],
        ["a", 2],
        ["c", 2],
      ]),
      0,
    ),
  ).toStrictEqual([]);
  expect(podium(new Map<string, number>(), 1)).toStrictEqual([]);
  expectTypeOf(podium).toEqualTypeOf<
    (
      scores: Map<string, number>,
      places: number,
    ) => { place: number; names: string[]; score: number }[]
  >();
  const m = new Map<string, number>([
    ["b", 0],
    ["a", 2],
    ["c", 2],
  ]);
  expect([...m.keys()]).toStrictEqual(["b", "a", "c"]);
  expect(sortedByValue(m)).toStrictEqual([
    ["a", 2],
    ["c", 2],
    ["b", 0],
  ]);
  expect([...m.keys()]).toStrictEqual(["b", "a", "c"]);
});
