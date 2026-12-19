// このファイルは書き換えないでください
import source from "../src/q02-19-all-tags.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { allTags, tagRanking } from "../src/q02-19-all-tags";
test("問19 allTags", () => {
  expect(allTags([{ tags: ["ts", "js"] }, { tags: ["js", "css"] }, { tags: [] }])).toEqual([
    "ts",
    "js",
    "css",
  ]);
  expectTypeOf(allTags).parameters.toEqualTypeOf<[{ tags: string[] }[]]>();
  expectTypeOf(allTags).returns.toEqualTypeOf<string[]>();
});

test("tagRanking の確認", () => {
  expect(
    tagRanking([{ tags: ["b", "a", "b"] }, { tags: ["a", "c"] }, { tags: ["b"] }], 2),
  ).toStrictEqual([
    ["b", 2],
    ["a", 2],
  ]);
  expect(tagRanking([{ tags: ["x", "x"] }], 2)).toStrictEqual([]);
  expect(tagRanking([{ tags: [] }], 0)).toStrictEqual([]);
  expectTypeOf(tagRanking).toEqualTypeOf<
    (posts: { tags: string[] }[], min: number) => [string, number][]
  >();
  expect(allTags([{ tags: ["b", "a", "b"] }, { tags: ["c", "a"] }])).toStrictEqual(["b", "a", "c"]);
});

test("Set を使った重複・所属の確認", () => {
  expect(
    nodes(declaration(source, "allTags").body, "NewExpression").some((x) =>
      nodes(x.callee, "Identifier").some((i) => i.name === "Set"),
    ),
  ).toBe(true);
});
