// このファイルは書き換えないでください
import { expectTypeOf, expect, test } from "vitest";
import { includesValue, missing } from "../src/q06-14-includes-value";
test("問14 includesValue", () => {
  expect(includesValue([1, 2], 2)).toBe(true);
  expect(includesValue(["a"], "b")).toBe(false);
  const call = () => {
    // @ts-expect-error 数値の配列から文字列は探せない
    includesValue([1, 2], "2");
  };
  expect(typeof call).toBe("function");
});

test("missing の確認", () => {
  expect(missing([1, 0], [0, 2, 2, 1, 4])).toStrictEqual([2, 4]);
  expect(missing([""], ["a", "", "a"])).toStrictEqual(["a"]);
  expect(missing([], [])).toStrictEqual([]);

  const x = { id: 0 };
  const y = { id: 0 };
  expect(missing([x], [x, y])[0]).toBe(y);
  expect(includesValue([NaN], NaN)).toBe(true);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(includesValue).toEqualTypeOf<<T>(items: readonly T[], value: T) => boolean>();
  expectTypeOf(includesValue<number>).returns.toEqualTypeOf<boolean>();
  expectTypeOf(includesValue<{ id: number; active: boolean }>).returns.toEqualTypeOf<boolean>();
  expectTypeOf(missing).toEqualTypeOf<<T>(available: readonly T[], wanted: readonly T[]) => T[]>();
  expectTypeOf(missing<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(missing<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
});
