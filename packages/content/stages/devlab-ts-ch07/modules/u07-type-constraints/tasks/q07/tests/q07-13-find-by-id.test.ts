// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { findById, findMany } from "../src/q07-13-find-by-id";
test("問13 findById", () => {
  const rows = [
    { id: 1, name: "a" },
    { id: 2, name: "b" },
  ];
  expect(findById(rows, 2)).toEqual({ id: 2, name: "b" });
  expect(findById(rows, 3)).toBeUndefined();
  expectTypeOf(findById(rows, 2)).toEqualTypeOf<{ id: number; name: string } | undefined>();
});

test("findMany の確認", () => {
  expect(
    findMany(
      [
        { id: 1, name: "星" },
        { id: 2, name: "月" },
        { id: 1, name: "空" },
      ],
      [2, 3, 1, 1],
    ),
  ).toStrictEqual([{ id: 2, name: "月" }, undefined, { id: 1, name: "星" }, { id: 1, name: "星" }]);
  expect(findMany([{ id: 0, ok: false }], [0])).toStrictEqual([{ id: 0, ok: false }]);
  expect(findMany([], [])).toStrictEqual([]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(findById).toEqualTypeOf<
    <T extends { id: number }>(items: readonly T[], id: number) => T | undefined
  >();
  expectTypeOf(findById<{ id: number; name: string }>).returns.toEqualTypeOf<
    { id: number; name: string } | undefined
  >();
  expectTypeOf(findById<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean } | undefined
  >();
  expectTypeOf(findMany).toEqualTypeOf<
    <T extends { id: number }>(items: readonly T[], ids: readonly number[]) => (T | undefined)[]
  >();
  expectTypeOf(findMany<{ id: number; name: string }>).returns.toEqualTypeOf<
    ({ id: number; name: string } | undefined)[]
  >();
  expectTypeOf(findMany<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    ({ id: number; active: boolean } | undefined)[]
  >();
});
