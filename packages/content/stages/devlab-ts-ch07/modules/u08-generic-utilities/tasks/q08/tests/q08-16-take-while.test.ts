// このファイルは書き換えないでください
import { expectTypeOf, expect, test } from "vitest";
import { takeWhile, takePrefix } from "../src/q08-16-take-while";
test("問16 takeWhile", () => {
  expect(takeWhile([1, 2, 5, 1], (n) => n < 3)).toEqual([1, 2]);
  expect(takeWhile(["a"], () => false)).toEqual([]);
});

test("takePrefix の確認", () => {
  expect(
    takePrefix(
      ["a", "bb", "", "cc"],
      (s) => s !== "",
      (s) => s.length,
    ),
  ).toStrictEqual({ converted: [1, 2], rest: ["", "cc"] });
  expect(
    takePrefix(
      [0, 1],
      (n) => n > 0,
      (n) => String(n),
    ),
  ).toStrictEqual({ converted: [], rest: [0, 1] });

  const checks: number[] = [];
  const converted: number[] = [];
  expect(
    takePrefix(
      [0, 1, 2],
      (n) => {
        checks.push(n);
        return n < 1;
      },
      (n) => {
        converted.push(n);
        return true;
      },
    ),
  ).toStrictEqual({ converted: [true], rest: [1, 2] });
  expect(checks).toStrictEqual([0, 1]);
  expect(converted).toStrictEqual([0]);
  expect(takeWhile([undefined, 1], () => true)).toStrictEqual([undefined, 1]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(takeWhile).toEqualTypeOf<
    <T>(items: readonly T[], predicate: (item: T) => boolean) => T[]
  >();
  expectTypeOf(takeWhile<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(takeWhile<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
  expectTypeOf(takePrefix).toEqualTypeOf<
    <T, U>(
      items: readonly T[],
      accept: (item: T) => boolean,
      convert: (item: T) => U,
    ) => { converted: U[]; rest: T[] }
  >();
  expectTypeOf(takePrefix<number, string>).returns.toEqualTypeOf<{
    converted: string[];
    rest: number[];
  }>();
  expectTypeOf(takePrefix<{ id: number; active: boolean }, boolean>).returns.toEqualTypeOf<{
    converted: boolean[];
    rest: { id: number; active: boolean }[];
  }>();
});
