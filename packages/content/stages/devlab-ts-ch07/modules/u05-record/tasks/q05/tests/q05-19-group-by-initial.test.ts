// このファイルは書き換えないでください
import source from "../src/q05-19-group-by-initial.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { groupByInitial, initialStats } from "../src/q05-19-group-by-initial";
test("問19 groupByInitial", () => {
  expect(groupByInitial(["apple", "avocado", "banana"])).toEqual({
    a: ["apple", "avocado"],
    b: ["banana"],
  });
  expectTypeOf(groupByInitial).parameters.toEqualTypeOf<[readonly string[]]>();
  expectTypeOf(groupByInitial).returns.toEqualTypeOf<Record<string, string[]>>();
});

test("initialStats の確認", () => {
  expect(initialStats(["9a", "2a", "🌸花", "🌸木", "🌼草"], 1)).toStrictEqual([
    { initial: "🌸", count: 2 },
    { initial: "9", count: 1 },
    { initial: "2", count: 1 },
    { initial: "🌼", count: 1 },
  ]);
  expect(initialStats(["a", "b", "a"], 2)).toStrictEqual([{ initial: "a", count: 2 }]);
  expect(initialStats([], 1)).toStrictEqual([]);
  expectTypeOf(initialStats).toEqualTypeOf<
    (words: readonly string[], min: number) => { initial: string; count: number }[]
  >();
  expect(groupByInitial(["", "🍋x", "🍎y"])).toStrictEqual({
    "": [""],
    "🍋": ["🍋x"],
    "🍎": ["🍎y"],
  });
});

test("指定された型の作り方を確認する", () => {
  const tagsgroupByInitial = typeOperators(source, "groupByInitial");
  expect(tagsgroupByInitial, "groupByInitial").toContain("Record");
});
