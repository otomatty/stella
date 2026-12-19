// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { dropFirst } from "../src/q05-03-drop-first";
test("問3 dropFirst", () => {
  const items = ["a", "b", "c"];
  expect(dropFirst(items)).toEqual(["b", "c"]);
  expect(dropFirst([])).toEqual([]);
  expect(items).toEqual(["a", "b", "c"]);
  expectTypeOf(dropFirst).parameters.toEqualTypeOf<[readonly string[]]>();
  expectTypeOf(dropFirst).returns.toEqualTypeOf<string[]>();
});

test("重複や順番を保ち、別の配列を返す", () => {
  const original = Object.freeze(["b", "a", "a"]);
  const answer = dropFirst(original);
  expect(answer).not.toBe(original);
  expect(answer).toStrictEqual(["a", "a"]);
});
