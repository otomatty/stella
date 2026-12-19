// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { replaceAt } from "../src/q05-07-replace-at";
test("問7 replaceAt", () => {
  const items = ["a", "b", "c"];
  expect(replaceAt(items, 1, "x")).toEqual(["a", "x", "c"]);
  expect(items).toEqual(["a", "b", "c"]);
  expectTypeOf(replaceAt).parameters.toEqualTypeOf<[readonly string[], number, string]>();
  expectTypeOf(replaceAt).returns.toEqualTypeOf<string[]>();
});

test("重複や順番を保ち、別の配列を返す", () => {
  const original = Object.freeze(["b", "a", "a"]);
  const answer = replaceAt(original, 1, "z");
  expect(answer).not.toBe(original);
  expect(answer).toStrictEqual(["b", "z", "a"]);
});
