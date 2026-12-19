// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { zip, zipRemainder } from "../src/q06-19-zip";
test("問19 zip", () => {
  const nums: number[] = [1, 2];
  const words: string[] = ["a", "b", "c"];
  expect(zip(nums, words)).toEqual([
    [1, "a"],
    [2, "b"],
  ]);
  expectTypeOf(zip(nums, words)).toEqualTypeOf<[number, string][]>();
});

test("zipRemainder の確認", () => {
  expect(zipRemainder([1, undefined, 3], ["a", "b"])).toStrictEqual({
    pairs: [
      [1, "a"],
      [undefined, "b"],
    ],
    left: [3],
    right: [],
  });
  expect(zipRemainder([], [false])).toStrictEqual({ pairs: [], left: [], right: [false] });
  expect(zipRemainder(["a"], [undefined, 0])).toStrictEqual({
    pairs: [["a", undefined]],
    left: [],
    right: [0],
  });

  expect(zip([undefined, 2], [1, undefined, 3])).toStrictEqual([
    [undefined, 1],
    [2, undefined],
  ]);
  expect(zip([1], [])).toStrictEqual([]);
  expect(zip([{ id: 1 }], [false])).toStrictEqual([[{ id: 1 }, false]]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(zip).toEqualTypeOf<<A, B>(a: readonly A[], b: readonly B[]) => [A, B][]>();
  expectTypeOf(zip<number, string>).returns.toEqualTypeOf<[number, string][]>();
  expectTypeOf(zip<{ id: number; active: boolean }, boolean>).returns.toEqualTypeOf<
    [{ id: number; active: boolean }, boolean][]
  >();
  expectTypeOf(zipRemainder).toEqualTypeOf<
    <A, B>(a: readonly A[], b: readonly B[]) => { pairs: [A, B][]; left: A[]; right: B[] }
  >();
  expectTypeOf(zipRemainder<number, string>).returns.toEqualTypeOf<{
    pairs: [number, string][];
    left: number[];
    right: string[];
  }>();
  expectTypeOf(zipRemainder<{ id: number; active: boolean }, boolean>).returns.toEqualTypeOf<{
    pairs: [{ id: number; active: boolean }, boolean][];
    left: { id: number; active: boolean }[];
    right: boolean[];
  }>();
});
