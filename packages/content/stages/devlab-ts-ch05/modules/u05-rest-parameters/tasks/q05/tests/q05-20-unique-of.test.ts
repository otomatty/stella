// このファイルは書き換えないでください
import source from "../src/q05-20-unique-of.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { uniqueOf, addTags } from "../src/q05-20-unique-of";
test("問20 uniqueOf", () => {
  expect(uniqueOf("a", "b", "a")).toEqual(["a", "b"]);
  expect(uniqueOf()).toEqual([]);
  expectTypeOf(uniqueOf).parameters.toEqualTypeOf<string[]>();
  expectTypeOf(uniqueOf).returns.toEqualTypeOf<string[]>();
});

test("addTags の確認", () => {
  expect(addTags(["a"], [" A ", "b"], ["B", " C "])).toBe("#b #c");
  expect(addTags([])).toBe("");
  expect(addTags(["x"], ["X", " "])).toBe("");
  expectTypeOf(addTags).toEqualTypeOf<
    (saved: string[], ...groups: (readonly string[])[]) => string
  >();
  const saved = ["a"];
  expect(addTags(saved, Object.freeze(["b", "A"]), [" b ", "c"])).toBe("#b #c");
  expect(saved).toStrictEqual(["a", "b", "c"]);
  expect(addTags(saved, ["B"])).toBe("");
});

test("引数の書き方を確かめる", () => {
  expect(declaration(source, "uniqueOf").params.some((p) => p.type === "RestElement")).toBe(true);
});
