// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { shortest } from "../src/q07-02-shortest";
test("問2 shortest", () => {
  const words: string[] = ["abc", "a", "ab"];
  expect(shortest(words)).toBe("a");
  expect(shortest([[1, 2], [3]])).toEqual([3]);
  expectTypeOf(shortest(words)).toEqualTypeOf<string | undefined>();
  const call = () => {
    // @ts-expect-error 数値には length がない
    shortest([1, 2]);
  };
  expect(typeof call).toBe("function");
});

test("境界と組み合わせ", () => {
  const a = { length: 1, id: 1 };
  const b = { length: 1, id: 2 };
  expect(shortest([a, b])).toBe(a);
  expect(shortest(["長い", ""])).toBe("");
  expect(shortest<string>([])).toBeUndefined();
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(shortest).toEqualTypeOf<
    <T extends { length: number }>(items: readonly T[]) => T | undefined
  >();
  expectTypeOf(shortest<string>).returns.toEqualTypeOf<string | undefined>();
  expectTypeOf(shortest<{ length: number; id: number }>).returns.toEqualTypeOf<
    { length: number; id: number } | undefined
  >();
});
