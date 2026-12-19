// このファイルは書き換えないでください
import source from "../src/q01-11-tag.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type Tag, allTags } from "../src/q01-11-tag";
test("問11 Tag", () => {
  expectTypeOf<Tag>().toEqualTypeOf<string>();
});

test("allTags の確認", () => {
  expect(allTags(" new ", " hot ", "hot", "")).toStrictEqual(["new", "sale", "hot"]);
  expect(allTags()).toStrictEqual(["new", "sale"]);
  expectTypeOf(allTags).toEqualTypeOf<(...added: Tag[]) => Tag[]>();
});

test("指定された型の作り方を確認する", () => {
  const tagsTag = typeOperators(source, "Tag");
  expect(tagsTag, "Tag").toContain("typeof TAGS");
  expect(tagsTag, "Tag").toContain("[]");
});
