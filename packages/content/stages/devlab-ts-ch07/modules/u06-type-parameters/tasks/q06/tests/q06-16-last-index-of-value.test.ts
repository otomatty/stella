// このファイルは書き換えないでください
import { expectTypeOf, expect, test } from "vitest";
import { lastIndexOfValue, afterLast } from "../src/q06-16-last-index-of-value";
test("問16 lastIndexOfValue", () => {
  expect(lastIndexOfValue(["a", "b", "a"], "a")).toBe(2);
  expect(lastIndexOfValue([1], 2)).toBe(-1);
  const call = () => {
    // @ts-expect-error 文字列の配列から数値は探せない
    lastIndexOfValue(["a"], 1);
  };
  expect(typeof call).toBe("function");
});

test("afterLast の確認", () => {
  expect(afterLast(Object.freeze([0, 1, 0, 2]), 0)).toStrictEqual({ index: 2, tail: [2] });
  expect(afterLast(["a"], "a")).toStrictEqual({ index: 0, tail: [] });
  expect(afterLast([], false)).toBeUndefined();

  const a = { id: 1 };
  const b = { id: 1 };
  expect(lastIndexOfValue([a, b], a)).toBe(0);
  expect(lastIndexOfValue([a], b)).toBe(-1);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(lastIndexOfValue).toEqualTypeOf<<T>(items: readonly T[], value: T) => number>();
  expectTypeOf(lastIndexOfValue<number>).returns.toEqualTypeOf<number>();
  expectTypeOf(lastIndexOfValue<{ id: number; active: boolean }>).returns.toEqualTypeOf<number>();
  expectTypeOf(afterLast).toEqualTypeOf<
    <T>(items: readonly T[], target: T) => { index: number; tail: T[] } | undefined
  >();
  expectTypeOf(afterLast<number>).returns.toEqualTypeOf<
    { index: number; tail: number[] } | undefined
  >();
  expectTypeOf(afterLast<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { index: number; tail: { id: number; active: boolean }[] } | undefined
  >();
});
