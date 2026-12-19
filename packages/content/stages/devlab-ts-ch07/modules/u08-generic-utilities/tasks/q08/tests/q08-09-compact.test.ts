// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { compact, compactGroups } from "../src/q08-09-compact";
test("問9 compact", () => {
  const values: (number | null | undefined)[] = [1, null, 2, undefined, 0];
  expect(compact(values)).toEqual([1, 2, 0]);
  expectTypeOf(compact(values)).toEqualTypeOf<number[]>();
});

test("compactGroups の確認", () => {
  expect(compactGroups([[null, 0], [undefined], [1, null, 2]])).toStrictEqual([[0], [1, 2]]);
  expect(compactGroups([[false, null], [true]])).toStrictEqual([[false], [true]]);
  expect(compactGroups([[], [null], []])).toStrictEqual([]);
});

test("境界と組み合わせ", () => {
  expect(compact([false, null, undefined, true])).toStrictEqual([false, true]);
  expect(compact(["", null, "a"])).toStrictEqual(["", "a"]);
  expectTypeOf(compact<number | null>([1, null])).toEqualTypeOf<number[]>();
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(compact).toEqualTypeOf<
    <T>(items: readonly (T | null | undefined)[]) => NonNullable<T>[]
  >();
  expectTypeOf(compact<number>).returns.toEqualTypeOf<NonNullable<number>[]>();
  expectTypeOf(compact<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    NonNullable<{ id: number; active: boolean }>[]
  >();
  expectTypeOf(compactGroups).toEqualTypeOf<
    <T>(groups: readonly (readonly (T | null | undefined)[])[]) => NonNullable<T>[][]
  >();
  expectTypeOf(compactGroups<number>).returns.toEqualTypeOf<NonNullable<number>[][]>();
  expectTypeOf(compactGroups<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    NonNullable<{ id: number; active: boolean }>[][]
  >();
});
