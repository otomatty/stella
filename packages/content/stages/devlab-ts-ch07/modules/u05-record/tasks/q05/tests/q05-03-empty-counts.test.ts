// このファイルは書き換えないでください
import source from "../src/q05-03-empty-counts.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { emptyCounts, type Category } from "../src/q05-03-empty-counts";
test("問3 emptyCounts", () => {
  expect(emptyCounts()).toEqual({ food: 0, drink: 0, other: 0 });
  expectTypeOf(emptyCounts).parameters.toEqualTypeOf<[]>();
  expectTypeOf(emptyCounts).returns.toEqualTypeOf<Record<Category, number>>();
});

test("境界と組み合わせ", () => {
  const a = emptyCounts();
  a.drink = 2;
  expect(emptyCounts()).toStrictEqual({ food: 0, drink: 0, other: 0 });
});

test("指定された型の作り方を確認する", () => {
  const tagsemptyCounts = typeOperators(source, "emptyCounts");
  expect(tagsemptyCounts, "emptyCounts").toContain("Record");
});
