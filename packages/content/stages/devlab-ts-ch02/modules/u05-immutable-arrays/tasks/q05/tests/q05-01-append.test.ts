// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { append } from "../src/q05-01-append";
test("問1 append", () => {
  const items = ["a", "b"];
  expect(append(items, "c")).toEqual(["a", "b", "c"]);
  expect(items).toEqual(["a", "b"]);
  expectTypeOf(append).parameters.toEqualTypeOf<[readonly string[], string]>();
  expectTypeOf(append).returns.toEqualTypeOf<string[]>();
});

test("重複や順番を保ち、別の配列を返す", () => {
  const original = Object.freeze(["b", "a", "a"]);
  const answer = append(original, "a");
  expect(answer).not.toBe(original);
  expect(answer).toStrictEqual(["b", "a", "a", "a"]);
});
