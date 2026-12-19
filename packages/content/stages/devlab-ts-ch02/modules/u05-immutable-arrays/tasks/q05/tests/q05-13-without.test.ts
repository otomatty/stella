// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { without, updateRecent } from "../src/q05-13-without";
test("問13 without", () => {
  const items = ["a", "b", "a"];
  expect(without(items, "a")).toEqual(["b"]);
  expect(items).toEqual(["a", "b", "a"]);
  expectTypeOf(without).parameters.toEqualTypeOf<[readonly string[], string]>();
  expectTypeOf(without).returns.toEqualTypeOf<string[]>();
});

test("updateRecent の確認", () => {
  expect(updateRecent(Object.freeze(["a", "b", "a", "c", "d"]), "a")).toStrictEqual([
    "c",
    "d",
    "a",
  ]);
  expect(updateRecent([], "x")).toStrictEqual(["x"]);
  expect(updateRecent(["a", "a"], "a")).toStrictEqual(["a"]);
  expectTypeOf(updateRecent).toEqualTypeOf<
    (items: readonly string[], current: string) => string[]
  >();
});
