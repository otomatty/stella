// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { applyTwice, twiceEach } from "../src/q07-12-apply-twice";
test("問12 applyTwice", () => {
  expect(applyTwice((n) => n + 3, 1)).toBe(7);
  expect(applyTwice((n) => n * n, 3)).toBe(81);
  expectTypeOf(applyTwice).parameters.toEqualTypeOf<[(n: number) => number, number]>();
  expectTypeOf(applyTwice).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(applyTwice((n) => n + 3, 4)).toBe(10);
  expect(applyTwice((n) => n * n, 2)).toBe(16);
});

test("twiceEach の確認", () => {
  expect(twiceEach([2, -1], (n) => n * 2)).toStrictEqual([8, -4]);
  expect(twiceEach([0, 1], (n) => n + 1)).toStrictEqual([2, 3]);
  expect(twiceEach([], () => 0)).toStrictEqual([]);
  expectTypeOf(twiceEach).toEqualTypeOf<
    (items: readonly number[], fn: (n: number) => number) => number[]
  >();
  const log: number[] = [];
  expect(
    twiceEach([2, 5], (n) => {
      log.push(n);
      return n + 1;
    }),
  ).toEqual([4, 7]);
  expect(log).toEqual([2, 3, 5, 6]);
});
