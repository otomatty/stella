// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { uniqueByKey } from "../src/q08-04-unique-by-key";
test("問4 uniqueByKey", () => {
  const words: string[] = ["ab", "cd", "e"];
  expect(uniqueByKey(words, (s) => s.length)).toEqual(["ab", "e"]);
  expectTypeOf(uniqueByKey(words, (s) => s)).toEqualTypeOf<string[]>();
});

test("境界と組み合わせ", () => {
  expect(uniqueByKey([1, "1", 1, "1"], (x) => x)).toStrictEqual([1, "1"]);
  expect(
    uniqueByKey(
      [
        { id: 1, n: 0 },
        { id: 1, n: 1 },
      ],
      (x) => x.id,
    ),
  ).toStrictEqual([{ id: 1, n: 0 }]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(uniqueByKey).toEqualTypeOf<
    <T>(items: readonly T[], keyFn: (item: T) => string | number) => T[]
  >();
  expectTypeOf(uniqueByKey<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(uniqueByKey<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
});
