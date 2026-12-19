// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { addTag, type Tagged, type Named, tagAll } from "../src/q06-18-add-tag";
test("問18 addTag", () => {
  expectTypeOf<Tagged>().toEqualTypeOf<Named & { tags: string[] }>();
  const memo = { name: "メモ", tags: ["a"] };
  expect(addTag(memo, "b")).toEqual({ name: "メモ", tags: ["a", "b"] });
  expect(memo.tags).toEqual(["a"]);
  expectTypeOf(addTag).parameters.toEqualTypeOf<[Tagged, string]>();
  expectTypeOf(addTag).returns.toEqualTypeOf<Tagged>();
});

test("tagAll の確認", () => {
  expect(tagAll({ name: "A", tags: ["文"] }, [" 文 ", "理", "理", " "])).toStrictEqual({
    name: "A",
    tags: ["文", "理"],
  });
  expect(tagAll({ name: "B", tags: [] }, ["b", "a"])).toStrictEqual({
    name: "B",
    tags: ["b", "a"],
  });
  expectTypeOf(tagAll).toEqualTypeOf<(x: Tagged, extras: readonly string[]) => Tagged>();
  const old = { name: "A", tags: ["文"] };
  const copied = tagAll(old, []);
  expect(copied).not.toBe(old);
  expect(copied.tags).not.toBe(old.tags);
  expect(tagAll(old, ["芸"]).tags).toStrictEqual(["文", "芸"]);
  expect(old.tags).toStrictEqual(["文"]);
});
