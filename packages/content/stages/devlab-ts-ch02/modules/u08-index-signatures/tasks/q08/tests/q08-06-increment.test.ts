// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { increment } from "../src/q08-06-increment";
test("問6 increment", () => {
  const counts = { a: 1 };
  expect(increment(counts, "a")).toEqual({ a: 2 });
  expect(increment(counts, "b")).toEqual({ a: 1, b: 1 });
  expect(counts).toEqual({ a: 1 });
  expectTypeOf(increment).parameters.toEqualTypeOf<[{ [key: string]: number }, string]>();
  expectTypeOf(increment).returns.toEqualTypeOf<{ [key: string]: number }>();
});

test("境界と組み合わせ", () => {
  const c = Object.freeze({ a: -1, b: 2 });
  expect(increment(c, "a")).toStrictEqual({ a: 0, b: 2 });
  expect(increment(c, "z")).toStrictEqual({ a: -1, b: 2, z: 1 });
});

test("名前が既存のプロパティと重なる場合", () => {
  expect(increment({}, "constructor")).toStrictEqual({ constructor: 1 });
  expect(increment({ ["__proto__"]: 1 }, "__proto__")).toStrictEqual({ ["__proto__"]: 2 });
});
