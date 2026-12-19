// このファイルは書き換えないでください
import { expectTypeOf, expect, test } from "vitest";
import { dropWhile, trimEdges } from "../src/q08-17-drop-while";
test("問17 dropWhile", () => {
  expect(dropWhile([1, 2, 5, 1], (n) => n < 3)).toEqual([5, 1]);
  expect(dropWhile(["a"], () => true)).toEqual([]);
});

test("境界と組み合わせ", () => {
  const checked: (number | undefined)[] = [];
  expect(
    dropWhile(Object.freeze([undefined, 0, 1, 0]), (n) => {
      checked.push(n);
      return n !== 1;
    }),
  ).toStrictEqual([1, 0]);
  expect(checked).toStrictEqual([undefined, 0, 1]);
  expect(dropWhile([0, undefined, 1], (n) => n === 0)).toStrictEqual([undefined, 1]);
});

test("trimEdges の確認", () => {
  expect(trimEdges(Object.freeze([0, 1, 0, 2, 0]), (x) => x === 0)).toStrictEqual([1, 0, 2]);
  expect(trimEdges([undefined, "", undefined], (x) => x === undefined)).toStrictEqual([""]);
  expect(trimEdges([false, false], (x) => !x)).toStrictEqual([]);
  expect(trimEdges([], () => false)).toStrictEqual([]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(dropWhile).toEqualTypeOf<
    <T>(items: readonly T[], predicate: (item: T) => boolean) => T[]
  >();
  expectTypeOf(dropWhile<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(dropWhile<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
  expectTypeOf(trimEdges).toEqualTypeOf<
    <T>(items: readonly T[], skip: (item: T) => boolean) => T[]
  >();
  expectTypeOf(trimEdges<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(trimEdges<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
});
