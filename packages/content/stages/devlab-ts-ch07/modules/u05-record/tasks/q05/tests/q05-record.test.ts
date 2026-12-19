import source from "../src/q05-record.ts?raw";
import { typeOperators } from "./syntax";
import { describe, expect, expectTypeOf, test } from "vitest";
import {
  CATEGORY_LABELS,
  type Category,
  type Item,
  countByCategory,
  indexByName,
  totalByCategory,
  saleSummary,
} from "../src/q05-record";

const items = (): Item[] => [
  { name: "パン", category: "food", price: 200 },
  { name: "お茶", category: "drink", price: 150 },
  { name: "おにぎり", category: "food", price: 130 },
];

describe("countByCategory", () => {
  test("すべてのカテゴリの数を返す", () => {
    expect(countByCategory(items())).toEqual({ food: 2, drink: 1, other: 0 });
    expect(countByCategory([])).toEqual({ food: 0, drink: 0, other: 0 });
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(countByCategory).parameters.toEqualTypeOf<[readonly Item[]]>();
    expectTypeOf(countByCategory).returns.toEqualTypeOf<Record<Category, number>>();
  });
});

describe("totalByCategory", () => {
  test("カテゴリごとの合計", () => {
    expect(totalByCategory(items())).toEqual({ food: 330, drink: 150, other: 0 });
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(totalByCategory).parameters.toEqualTypeOf<[readonly Item[]]>();
    expectTypeOf(totalByCategory).returns.toEqualTypeOf<Record<Category, number>>();
  });
});

describe("CATEGORY_LABELS", () => {
  test("値と型", () => {
    expect(CATEGORY_LABELS).toEqual({ food: "食べ物", drink: "飲み物", other: "その他" });
    expectTypeOf(CATEGORY_LABELS).toEqualTypeOf<Record<Category, string>>();
  });
});

describe("indexByName", () => {
  test("名前で引けるようにする", () => {
    const index = indexByName(items());
    expect(index).toHaveProperty("お茶", { name: "お茶", category: "drink", price: 150 });
    expect(Object.keys(index)).toEqual(["パン", "お茶", "おにぎり"]);
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(indexByName).parameters.toEqualTypeOf<[readonly Item[]]>();
    expectTypeOf(indexByName).returns.toEqualTypeOf<Record<string, Item>>();
  });
});

test("saleSummary の確認", () => {
  expect(
    saleSummary(
      [
        { name: "a", category: "food", price: 20 },
        { name: "b", category: "food", price: 12 },
        { name: "a", category: "drink", price: 0 },
        { name: "c", category: "other", price: 1 },
      ],
      { other: 2 },
    ),
  ).toStrictEqual(["食べ物: 1件・12円", "飲み物: 1件・0円"]);
  expect(saleSummary([], {})).toStrictEqual([]);
  expect(
    saleSummary([{ name: "__proto__", category: "drink", price: 5 }], { drink: 5 }),
  ).toStrictEqual(["飲み物: 1件・5円"]);
  expectTypeOf(saleSummary).toEqualTypeOf<
    (items: readonly Item[], minimum: Partial<Record<Category, number>>) => string[]
  >();
});

test("指定された型の作り方を確認する", () => {
  const tagscountByCategory = typeOperators(source, "countByCategory");
  expect(tagscountByCategory, "countByCategory").toContain("Record");
  const tagstotalByCategory = typeOperators(source, "totalByCategory");
  expect(tagstotalByCategory, "totalByCategory").toContain("Record");
  const tagsindexByName = typeOperators(source, "indexByName");
  expect(tagsindexByName, "indexByName").toContain("Record");
});
