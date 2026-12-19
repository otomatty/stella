// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { mergeObjects } from "../src/q07-05-merge-objects";
test("問5 mergeObjects", () => {
  expect(mergeObjects({ a: 1 }, { b: "x" })).toEqual({ a: 1, b: "x" });
  expectTypeOf(mergeObjects({ a: 1 }, { b: "x" })).toEqualTypeOf<{ a: number } & { b: string }>();
  const call = () => {
    // @ts-expect-error 数値はオブジェクトではない
    mergeObjects(1, { b: "x" });
  };
  expect(typeof call).toBe("function");
});

test("境界と組み合わせ", () => {
  expect(mergeObjects(Object.freeze({ a: 1 }), Object.freeze({ b: "" }))).toStrictEqual({
    a: 1,
    b: "",
  });
  expect(mergeObjects({ ok: false }, { n: 0 })).toStrictEqual({ ok: false, n: 0 });
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(mergeObjects).toEqualTypeOf<
    <A extends object, B extends object>(a: A, b: B) => A & B
  >();
  expectTypeOf(mergeObjects<{ a: number }, { b: string }>).returns.toEqualTypeOf<
    { a: number } & { b: string }
  >();
  expectTypeOf(mergeObjects<{ ok: boolean }, { n: number }>).returns.toEqualTypeOf<
    { ok: boolean } & { n: number }
  >();
});
