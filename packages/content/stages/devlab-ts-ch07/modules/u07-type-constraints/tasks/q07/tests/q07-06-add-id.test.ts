// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { addId, addIds } from "../src/q07-06-add-id";
test("問6 addId", () => {
  expect(addId({ name: "山田" }, 1)).toEqual({ name: "山田", id: 1 });
  expectTypeOf(addId({ name: "山田" }, 1)).toEqualTypeOf<{ name: string } & { id: number }>();
});

test("addIds の確認", () => {
  expect(addIds([Object.freeze({ a: 1 }), { a: 2 }], 0)).toStrictEqual([
    { a: 1, id: 0 },
    { a: 2, id: 1 },
  ]);
  expect(addIds([{ ok: false }], 3)).toStrictEqual([{ ok: false, id: 3 }]);
  expect(addIds([], 1)).toStrictEqual([]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(addId).toEqualTypeOf<
    <T extends object>(value: T, id: number) => T & { id: number }
  >();
  expectTypeOf(addId<{ label: string }>).returns.toEqualTypeOf<
    { label: string } & { id: number }
  >();
  expectTypeOf(addId<{ ok: boolean }>).returns.toEqualTypeOf<{ ok: boolean } & { id: number }>();
  expectTypeOf(addIds).toEqualTypeOf<
    <T extends object>(rows: readonly T[], start: number) => (T & { id: number })[]
  >();
  expectTypeOf(addIds<{ a: number }>).returns.toEqualTypeOf<({ a: number } & { id: number })[]>();
  expectTypeOf(addIds<{ ok: boolean }>).returns.toEqualTypeOf<
    ({ ok: boolean } & { id: number })[]
  >();
});
