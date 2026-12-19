// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { removeKey } from "../src/q08-13-remove-key";
test("問13 removeKey", () => {
  const record = { a: 1, b: 2 };
  expect(removeKey(record, "a")).toEqual({ b: 2 });
  expect(record).toEqual({ a: 1, b: 2 });
  expectTypeOf(removeKey).parameters.toEqualTypeOf<[{ [key: string]: number }, string]>();
  expectTypeOf(removeKey).returns.toEqualTypeOf<{ [key: string]: number }>();
});

test("境界と組み合わせ", () => {
  const data = Object.freeze({ a: 0, b: 3 });
  expect(removeKey(data, "a")).toStrictEqual({ b: 3 });
  expect(removeKey(data, "x")).not.toBe(data);
});

test("特別な名前も消さずに残す", () => {
  expect(removeKey({ ["__proto__"]: 0, a: 8 }, "a")).toStrictEqual({ ["__proto__"]: 0 });
});
