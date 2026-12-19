// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { reversed, recent } from "../src/q05-11-reversed";
test("問11 reversed", () => {
  const items = ["a", "b", "c"];
  expect(reversed(items)).toEqual(["c", "b", "a"]);
  expect(items).toEqual(["a", "b", "c"]);
  expectTypeOf(reversed).parameters.toEqualTypeOf<[readonly string[]]>();
  expectTypeOf(reversed).returns.toEqualTypeOf<string[]>();
});

test("重複や順番を保ち、別の配列を返す", () => {
  const original = Object.freeze(["b", "a", "a"]);
  const answer = reversed(original);
  expect(answer).not.toBe(original);
  expect(answer).toStrictEqual(["a", "a", "b"]);
});

test("recent の確認", () => {
  expect(recent(["a", "b", "c"], 2)).toStrictEqual(["c", "b"]);
  expect(recent(Object.freeze(["a", "b"]), 0)).toStrictEqual([]);
  expect(recent(["b", "a", "b"], 4)).toStrictEqual(["b", "a", "b"]);
  expect(recent([], 1)).toStrictEqual([]);
  expectTypeOf(recent).toEqualTypeOf<(items: readonly string[], limit: number) => string[]>();
});
