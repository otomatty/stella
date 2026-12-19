// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { dropLast } from "../src/q05-04-drop-last";
test("問4 dropLast", () => {
  const items = ["a", "b", "c"];
  expect(dropLast(items)).toEqual(["a", "b"]);
  expect(items).toEqual(["a", "b", "c"]);
  expectTypeOf(dropLast).parameters.toEqualTypeOf<[readonly string[]]>();
  expectTypeOf(dropLast).returns.toEqualTypeOf<string[]>();
});

test("重複や順番を保ち、別の配列を返す", () => {
  const original = Object.freeze(["b", "a", "a"]);
  const answer = dropLast(original);
  expect(answer).not.toBe(original);
  expect(answer).toStrictEqual(["b", "a"]);
});
