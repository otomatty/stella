// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { averageAge, type Cat, type Dog, atLeastAverage } from "../src/q07-17-average-age";
test("問17 averageAge", () => {
  const cat: Cat = { name: "ミケ", age: 3, meow: "ニャー" };
  const dog: Dog = { name: "ポチ", age: 5, breed: "柴" };
  expect(averageAge([cat, dog])).toBe(4);
  expect(averageAge([])).toBe(0);
  expectTypeOf(averageAge).parameters.toEqualTypeOf<[readonly { age: number }[]]>();
  expectTypeOf(averageAge).returns.toEqualTypeOf<number>();
});

test("atLeastAverage の確認", () => {
  expect(
    atLeastAverage([
      { name: "A", age: 5 },
      { name: "B", age: 2 },
      { name: "C", age: 8 },
    ]),
  ).toStrictEqual([
    ["A", 5],
    ["C", 8],
  ]);
  expect(atLeastAverage([])).toStrictEqual([]);
  expectTypeOf(atLeastAverage).toEqualTypeOf<
    (items: readonly { name: string; age: number }[]) => [string, number][]
  >();
  const rows = [
    { name: "X", age: 2, meow: "にゃ" },
    { name: "Y", age: 3, breed: "柴" },
  ];
  expect(atLeastAverage(rows)).toStrictEqual([["Y", 3]]);
});
