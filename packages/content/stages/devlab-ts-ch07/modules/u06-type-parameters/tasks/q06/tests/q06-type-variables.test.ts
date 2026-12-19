import { describe, expect, expectTypeOf, test } from "vitest";
import {
  type Box,
  box,
  first,
  last,
  pair,
  repeat,
  unbox,
  edgeBoxes,
} from "../src/q06-type-variables";

const numbers: number[] = [3, 1, 2];
const words: string[] = ["a", "b"];

describe("first と last", () => {
  test("最初と最後", () => {
    expect(first(numbers)).toBe(3);
    expect(last(words)).toBe("b");
    const empty: number[] = [];
    expect(first(empty)).toBeUndefined();
    expect(last(empty)).toBeUndefined();
  });

  test("戻り値の型が要素の型になる", () => {
    expectTypeOf(first(numbers)).toEqualTypeOf<number | undefined>();
    expectTypeOf(first(words)).toEqualTypeOf<string | undefined>();
    expectTypeOf(last(numbers)).toEqualTypeOf<number | undefined>();
    expectTypeOf(last(words)).toEqualTypeOf<string | undefined>();
  });
});

describe("repeat", () => {
  test("times 個並べる", () => {
    expect(repeat("x", 3)).toEqual(["x", "x", "x"]);
    expect(repeat(0, 0)).toEqual([]);
  });

  test("戻り値の型", () => {
    const n = numbers.length;
    const s = words.join("");
    expectTypeOf(repeat(n, 2)).toEqualTypeOf<number[]>();
    expectTypeOf(repeat(s, 2)).toEqualTypeOf<string[]>();
  });
});

describe("pair", () => {
  test("タプルにする", () => {
    expect(pair("a", 1)).toEqual(["a", 1]);
  });

  test("戻り値の型", () => {
    const n = numbers.length;
    const s = words.join("");
    expectTypeOf(pair(s, n)).toEqualTypeOf<[string, number]>();
    expectTypeOf(pair(n, words)).toEqualTypeOf<[number, string[]]>();
  });
});

describe("Box", () => {
  test("入れて、取り出す", () => {
    expect(box(5)).toEqual({ value: 5 });
    expect(unbox({ value: "a" })).toBe("a");
  });

  test("型", () => {
    expectTypeOf<Box<number>>().toEqualTypeOf<{ value: number }>();
    const s = words.join("");
    expectTypeOf(box(s)).toEqualTypeOf<Box<string>>();
    const b: Box<number> = { value: 1 };
    expectTypeOf(unbox(b)).toEqualTypeOf<number>();
  });
});

test("edgeBoxes の確認", () => {
  const result = edgeBoxes([1, 2], ["x", "y"], 2);
  expect(result).toStrictEqual([{ value: [1, "y"] }, { value: [1, "y"] }]);
  expect(result[0]).not.toBe(result[1]);
  expect(edgeBoxes([], ["y"], 1)).toStrictEqual([]);
  expect(edgeBoxes([undefined], [false], 1)).toStrictEqual([{ value: [undefined, false] }]);
  expect(edgeBoxes(["x"], [true], 0)).toStrictEqual([]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(first).toEqualTypeOf<<T>(items: readonly T[]) => T | undefined>();
  expectTypeOf(first<number>).returns.toEqualTypeOf<number | undefined>();
  expectTypeOf(first<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean } | undefined
  >();
  expectTypeOf(last).toEqualTypeOf<<T>(items: readonly T[]) => T | undefined>();
  expectTypeOf(last<number>).returns.toEqualTypeOf<number | undefined>();
  expectTypeOf(last<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean } | undefined
  >();
  expectTypeOf(repeat).toEqualTypeOf<<T>(value: T, times: number) => T[]>();
  expectTypeOf(repeat<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(repeat<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
  expectTypeOf(pair).toEqualTypeOf<<A, B>(a: A, b: B) => [A, B]>();
  expectTypeOf(pair<number, string>).returns.toEqualTypeOf<[number, string]>();
  expectTypeOf(pair<{ id: number; active: boolean }, boolean>).returns.toEqualTypeOf<
    [{ id: number; active: boolean }, boolean]
  >();
  expectTypeOf(box).toEqualTypeOf<<T>(value: T) => Box<T>>();
  expectTypeOf(box<number>).returns.toEqualTypeOf<Box<number>>();
  expectTypeOf(box<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    Box<{ id: number; active: boolean }>
  >();
  expectTypeOf(unbox).toEqualTypeOf<<T>(box: Box<T>) => T>();
  expectTypeOf(unbox<number>).returns.toEqualTypeOf<number>();
  expectTypeOf(unbox<{ id: number; active: boolean }>).returns.toEqualTypeOf<{
    id: number;
    active: boolean;
  }>();
  expectTypeOf(edgeBoxes).toEqualTypeOf<
    <A, B>(items: readonly A[], labels: readonly B[], copies: number) => Box<[A, B]>[]
  >();
  expectTypeOf(edgeBoxes<number, string>).returns.toEqualTypeOf<Box<[number, string]>[]>();
  expectTypeOf(edgeBoxes<{ id: number; active: boolean }, boolean>).returns.toEqualTypeOf<
    Box<[{ id: number; active: boolean }, boolean]>[]
  >();
});
