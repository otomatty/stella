// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { findLastItem, lastFields } from "../src/q08-18-find-last-item";
test("問18 findLastItem", () => {
  const nums: number[] = [1, 4, 6, 7];
  expect(findLastItem(nums, (n) => n % 2 === 0)).toBe(6);
  expect(findLastItem(nums, (n) => n > 10)).toBeUndefined();
  expectTypeOf(findLastItem(nums, (n) => n > 0)).toEqualTypeOf<number | undefined>();
});

test("境界と組み合わせ", () => {
  const seen: (number | undefined)[] = [];
  expect(
    findLastItem([2, undefined, 0], (n) => {
      seen.push(n);
      return n !== 0;
    }),
  ).toBeUndefined();
  expect(seen).toStrictEqual([0, undefined]);
  expect(findLastItem(["", "x", ""], (s) => s !== "")).toBe("x");
});

test("lastFields の確認", () => {
  expect(
    lastFields([[{ n: 0 }, { n: 1 }, { n: 2 }], [], [{ n: 0 }]], "n", (x) => x % 2 === 0),
  ).toStrictEqual([2, undefined, 0]);
  expect(lastFields([[{ ok: true }, { ok: false }]], "ok", () => true)).toStrictEqual([false]);
  expect(lastFields([[{ text: "" }]], "text", (s) => s !== "")).toStrictEqual([undefined]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(findLastItem).toEqualTypeOf<
    <T>(items: readonly T[], predicate: (item: T) => boolean) => T | undefined
  >();
  expectTypeOf(findLastItem<number>).returns.toEqualTypeOf<number | undefined>();
  expectTypeOf(findLastItem<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean } | undefined
  >();
  expectTypeOf(lastFields).toEqualTypeOf<
    <T, K extends keyof T>(
      groups: readonly (readonly T[])[],
      key: K,
      accept: (value: T[K]) => boolean,
    ) => (T[K] | undefined)[]
  >();
  expectTypeOf(lastFields<{ id: number; name: string }, "name">).returns.toEqualTypeOf<
    ({ id: number; name: string }["name"] | undefined)[]
  >();
  expectTypeOf(lastFields<{ id: number; active: boolean }, "active">).returns.toEqualTypeOf<
    ({ id: number; active: boolean }["active"] | undefined)[]
  >();
});
