// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { pickKeys } from "../src/q08-12-pick-keys";
test("問12 pickKeys", () => {
  expect(pickKeys({ a: 1, b: 2, c: 3 }, ["a", "c", "z"])).toEqual({ a: 1, c: 3 });
  expectTypeOf(pickKeys).parameters.toEqualTypeOf<[{ [key: string]: number }, readonly string[]]>();
  expectTypeOf(pickKeys).returns.toEqualTypeOf<{ [key: string]: number }>();
});

test("境界と組み合わせ", () => {
  const values = Object.freeze({ a: 0, b: 3 });
  expect(pickKeys(values, ["a", "n", "a"])).toStrictEqual({ a: 0 });
  expect(pickKeys(values, [])).toStrictEqual({});
});

test("存在するキーだけを残す", () => {
  expect(pickKeys({ ["__proto__"]: 0 }, ["__proto__", "constructor"])).toStrictEqual({
    ["__proto__"]: 0,
  });
});
