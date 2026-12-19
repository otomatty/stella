// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { filledWith, filledRow } from "../src/q06-17-filled-with";
test("問17 filledWith", () => {
  const words: string[] = ["x"];
  expect(filledWith(3, 0)).toEqual([0, 0, 0]);
  expectTypeOf(filledWith(2, words)).toEqualTypeOf<string[][]>();
});

test("filledRow の確認", () => {
  expect(
    filledRow(3, 0, [
      [0, 7],
      [-1, 3],
      [-3, 5],
      [3, 9],
      [-4, 1],
      [0.5, 3],
    ]),
  ).toStrictEqual([5, 0, 3]);
  expect(filledRow(2, "a", [[1, ""]])).toStrictEqual(["a", ""]);
  expect(filledRow(0, false, [[0, true]])).toStrictEqual([]);

  const item = { ok: true };
  expect(filledWith(1, item)[0]).toBe(item);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(filledWith).toEqualTypeOf<<T>(length: number, value: T) => T[]>();
  expectTypeOf(filledWith<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(filledWith<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
  expectTypeOf(filledRow).toEqualTypeOf<
    <T>(length: number, initial: T, changes: readonly [number, T][]) => T[]
  >();
  expectTypeOf(filledRow<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(filledRow<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
});
