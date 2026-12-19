// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { boxOf, type Box, boxAll } from "../src/q06-08-box-of";
test("問8 boxOf", () => {
  const words: string[] = ["a"];
  expect(boxOf(5)).toEqual({ value: 5 });
  expectTypeOf<Box<number>>().toEqualTypeOf<{ value: number }>();
  expectTypeOf(boxOf(words)).toEqualTypeOf<Box<string[]>>();
});

test("boxAll の確認", () => {
  expect(boxAll([0, 1])).toStrictEqual([{ value: 0 }, { value: 1 }]);
  expect(boxAll([{ a: true }])).toStrictEqual([{ value: { a: true } }]);
  expect(boxAll([])).toStrictEqual([]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(boxOf).toEqualTypeOf<<T>(value: T) => Box<T>>();
  expectTypeOf(boxOf<number>).returns.toEqualTypeOf<Box<number>>();
  expectTypeOf(boxOf<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    Box<{ id: number; active: boolean }>
  >();
  expectTypeOf(boxAll).toEqualTypeOf<<T>(items: readonly T[]) => Box<T>[]>();
  expectTypeOf(boxAll<number>).returns.toEqualTypeOf<Box<number>[]>();
  expectTypeOf(boxAll<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    Box<{ id: number; active: boolean }>[]
  >();
});
