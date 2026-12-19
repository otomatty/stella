// このファイルは書き換えないでください
import source from "../src/q05-04-count-categories.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { countCategories, type Category } from "../src/q05-04-count-categories";
test("問4 countCategories", () => {
  expect(countCategories(["food", "food", "drink"])).toEqual({ food: 2, drink: 1, other: 0 });
  expectTypeOf(countCategories).parameters.toEqualTypeOf<[readonly Category[]]>();
  expectTypeOf(countCategories).returns.toEqualTypeOf<Record<Category, number>>();
});

test("境界と組み合わせ", () => {
  expect(countCategories([])).toStrictEqual({ food: 0, drink: 0, other: 0 });
  expect(countCategories(Object.freeze(["other", "drink", "other"]))).toStrictEqual({
    food: 0,
    drink: 1,
    other: 2,
  });
});

test("指定された型の作り方を確認する", () => {
  const tagscountCategories = typeOperators(source, "countCategories");
  expect(tagscountCategories, "countCategories").toContain("Record");
});
