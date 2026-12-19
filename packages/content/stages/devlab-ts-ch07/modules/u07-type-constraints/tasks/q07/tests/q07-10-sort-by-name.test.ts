// このファイルは書き換えないでください
import source from "../src/q07-10-sort-by-name.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { sortByName, sortedValues, type NameSorter } from "../src/q07-10-sort-by-name";
test("問10 sortByName", () => {
  const rows = [
    { name: "b", age: 1 },
    { name: "a", age: 2 },
  ];
  expect(sortByName(rows).map((r) => r.name)).toEqual(["a", "b"]);
  expectTypeOf(sortByName(rows)).toEqualTypeOf<{ name: string; age: number }[]>();
  const call = () => {
    // @ts-expect-error name を持たない要素は渡せない
    sortByName([{ title: "x" }]);
  };
  expect(typeof call).toBe("function");
});

test("sortedValues の確認", () => {
  expectTypeOf<NameSorter>().toEqualTypeOf<typeof sortByName>();
  expect(typeOperators(source, "NameSorter")).toContain("typeof sortByName");
  expect(typeOperators(source, "sortedValues")).toContain("NameSorter");
  const reverse: NameSorter = (items) => [...items].reverse();
  expect(
    sortedValues(
      [
        { name: "A", id: 1 },
        { name: "B", id: 2 },
      ],
      "id",
      reverse,
    ),
  ).toStrictEqual([2, 1]);
  expect(
    sortedValues(
      Object.freeze([
        { name: "B", id: 2 },
        { name: "A", id: 3 },
        { name: "A", id: 1 },
      ]),
      "id",
    ),
  ).toStrictEqual([3, 1, 2]);
  expect(sortedValues([{ name: "X", ok: false }], "ok")).toStrictEqual([false]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(sortByName).toEqualTypeOf<
    <T extends { name: string }>(items: readonly T[]) => T[]
  >();
  expectTypeOf(sortByName<{ id: number; name: string }>).returns.toEqualTypeOf<
    { id: number; name: string }[]
  >();
  expectTypeOf(sortByName<{ name: string; score: number }>).returns.toEqualTypeOf<
    { name: string; score: number }[]
  >();
  expectTypeOf(sortedValues).toEqualTypeOf<
    <T extends { name: string }, K extends keyof T>(
      items: readonly T[],
      key: K,
      sort?: typeof sortByName,
    ) => T[K][]
  >();
  expectTypeOf(sortedValues<{ id: number; name: string }, "id">).returns.toEqualTypeOf<
    { id: number; name: string }["id"][]
  >();
  expectTypeOf(sortedValues<{ name: string; ok: boolean }, "ok">).returns.toEqualTypeOf<
    { name: string; ok: boolean }["ok"][]
  >();
});
