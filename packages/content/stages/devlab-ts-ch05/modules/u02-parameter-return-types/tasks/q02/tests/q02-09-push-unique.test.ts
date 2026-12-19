// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { pushUnique, appendNames } from "../src/q02-09-push-unique";
test("問9 pushUnique", () => {
  const items = ["a"];
  expect(pushUnique(items, "b")).toBe(true);
  expect(pushUnique(items, "a")).toBe(false);
  expect(items).toEqual(["a", "b"]);
  expectTypeOf(pushUnique).parameters.toEqualTypeOf<[string[], string]>();
  expectTypeOf(pushUnique).returns.toEqualTypeOf<boolean>();
});

test("appendNames の確認", () => {
  expect(appendNames([], ["a", "a"])).toBe(1);
  expectTypeOf(appendNames).toEqualTypeOf<(target: string[], names: readonly string[]) => number>();
  const names = ["a"];
  expect(appendNames(names, Object.freeze([" a ", " ", "b", "b", "c"]))).toBe(2);
  expect(names).toStrictEqual(["a", "b", "c"]);
  expect(appendNames(names, [])).toBe(0);
});
