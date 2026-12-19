// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { incrementAt, voteCounts } from "../src/q05-20-increment-at";
test("問20 incrementAt", () => {
  const numbers = [1, 1, 1];
  expect(incrementAt(numbers, 1)).toEqual([1, 2, 1]);
  expect(numbers).toEqual([1, 1, 1]);
  expectTypeOf(incrementAt).parameters.toEqualTypeOf<[readonly number[], number]>();
  expectTypeOf(incrementAt).returns.toEqualTypeOf<number[]>();
});

test("voteCounts の確認", () => {
  expect(voteCounts(Object.freeze([1, 0, 10]), Object.freeze([0, 1, 1, -1, 3]), {})).toStrictEqual({
    counts: [2, 2, 10],
    top: [10, 2],
  });
  expect(voteCounts([1, 2, 3], [0, 0], { limit: 1 })).toStrictEqual({
    counts: [3, 2, 3],
    top: [3],
  });
  expect(voteCounts([3], [], { limit: 0 })).toStrictEqual({ counts: [3], top: [] });
  expect(voteCounts([], [1], {})).toStrictEqual({ counts: [], top: [] });
  expectTypeOf(voteCounts).toEqualTypeOf<
    (
      counts: readonly number[],
      votes: readonly number[],
      settings: { limit?: number },
    ) => { counts: number[]; top: number[] }
  >();
  const input = [2, 1, 3];
  expect(voteCounts(input, [], {}).counts).not.toBe(input);
});
