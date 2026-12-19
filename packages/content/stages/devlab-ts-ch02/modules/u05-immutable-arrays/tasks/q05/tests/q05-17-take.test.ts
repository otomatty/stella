// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { take, topScores } from "../src/q05-17-take";
test("問17 take", () => {
  expect(take([1, 2, 3, 4], 2)).toEqual([1, 2]);
  expect(take([1], 5)).toEqual([1]);
  expectTypeOf(take).parameters.toEqualTypeOf<[readonly number[], number]>();
  expectTypeOf(take).returns.toEqualTypeOf<number[]>();
});

test("topScores の確認", () => {
  expect(topScores(Object.freeze([2, 80, 10, 80, 3, -1]), {})).toStrictEqual([80, 10, 3]);
  expect(topScores([0, 0, -1], { limit: 2 })).toStrictEqual([0]);
  expect(topScores([10, 4], { limit: 0 })).toStrictEqual([]);
  expect(topScores([], {})).toStrictEqual([]);
  expectTypeOf(topScores).toEqualTypeOf<
    (scores: readonly number[], options: { limit?: number }) => number[]
  >();
});
