// このファイルは書き換えないでください
import source from "../src/q05-01-category-count.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type CategoryCount } from "../src/q05-01-category-count";
test("問1 CategoryCount", () => {
  expectTypeOf<CategoryCount>().toEqualTypeOf<{ food: number; drink: number; other: number }>();
});

test("指定された型の作り方を確認する", () => {
  const tagsCategoryCount = typeOperators(source, "CategoryCount");
  expect(tagsCategoryCount, "CategoryCount").toContain("Record");
});
