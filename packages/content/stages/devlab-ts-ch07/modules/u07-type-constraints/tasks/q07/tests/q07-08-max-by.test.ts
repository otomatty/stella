// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { maxBy } from "../src/q07-08-max-by";
test("問8 maxBy", () => {
  const words: string[] = ["a", "abc", "ab"];
  expect(maxBy(words, (s) => s.length)).toBe("abc");
  expectTypeOf(maxBy(words, (s) => s.length)).toEqualTypeOf<string | undefined>();
});

test("境界と組み合わせ", () => {
  const a = { cost: 5 };
  const b = { cost: 5 };
  const log: number[] = [];
  expect(
    maxBy([a, b, { cost: 1 }], (x) => {
      log.push(x.cost);
      return x.cost;
    }),
  ).toBe(a);
  expect(log).toStrictEqual([5, 5, 1]);
  expect(maxBy([1, -2, 5], (x) => -x)).toBe(-2);
  expect(maxBy([7], () => -Infinity)).toBe(7);
  expect(maxBy<number>([], (x) => x)).toBeUndefined();
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(maxBy).toEqualTypeOf<
    <T>(items: readonly T[], fn: (item: T) => number) => T | undefined
  >();
  expectTypeOf(maxBy<number>).returns.toEqualTypeOf<number | undefined>();
  expectTypeOf(maxBy<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean } | undefined
  >();
});
