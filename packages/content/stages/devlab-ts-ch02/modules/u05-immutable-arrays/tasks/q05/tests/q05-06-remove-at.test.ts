// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { removeAt } from "../src/q05-06-remove-at";
test("問6 removeAt", () => {
  const items = ["a", "b", "c"];
  expect(removeAt(items, 1)).toEqual(["a", "c"]);
  expect(items).toEqual(["a", "b", "c"]);
  expectTypeOf(removeAt).parameters.toEqualTypeOf<[readonly string[], number]>();
  expectTypeOf(removeAt).returns.toEqualTypeOf<string[]>();
});

test("重複や順番を保ち、別の配列を返す", () => {
  const original = Object.freeze(["b", "a", "a"]);
  const answer = removeAt(original, 2);
  expect(answer).not.toBe(original);
  expect(answer).toStrictEqual(["b", "a"]);
});
