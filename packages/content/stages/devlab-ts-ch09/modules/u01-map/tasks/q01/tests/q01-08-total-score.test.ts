// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { totalScore, meanScore } from "../src/q01-08-total-score";
test("問8 totalScore", () => {
  const scores = new Map([
    ["山田", 80],
    ["佐藤", 65],
  ]);
  expect(totalScore(scores)).toBe(145);
  expect(totalScore(new Map())).toBe(0);
  expectTypeOf(totalScore).parameters.toEqualTypeOf<[Map<string, number>]>();
  expectTypeOf(totalScore).returns.toEqualTypeOf<number>();
});

test("meanScore の確認", () => {
  expect(
    meanScore(
      new Map<string, number>([
        ["b", 0],
        ["a", 2],
        ["c", 2],
      ]),
    ),
  ).toBeCloseTo(1.3333333333333333);
  expect(meanScore(new Map<string, number>())).toBeUndefined();
  expect(meanScore(new Map([["a", 0]]))).toBe(0);
  expectTypeOf(meanScore).toEqualTypeOf<(scores: Map<string, number>) => number | undefined>();
});
