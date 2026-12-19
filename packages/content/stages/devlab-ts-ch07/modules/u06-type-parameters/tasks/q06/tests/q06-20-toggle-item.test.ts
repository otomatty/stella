// このファイルは書き換えないでください
import source from "../src/q06-20-toggle-item.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import {
  toggleItem,
  selectionHistory,
  selectionCounts,
  type Change,
  COUNTERS,
} from "../src/q06-20-toggle-item";
test("問20 toggleItem", () => {
  const words: string[] = ["a", "b"];
  expect(toggleItem(words, "a")).toEqual(["b"]);
  expect(toggleItem(words, "c")).toEqual(["a", "b", "c"]);
  expectTypeOf(toggleItem(words, "a")).toEqualTypeOf<string[]>();
});

test("selectionHistory の確認", () => {
  const log: number[] = [];
  const out = selectionHistory<number>(
    Object.freeze([0, 1, 1]),
    [
      [1, true],
      [2, false],
      [3, true],
      [4, true],
    ],
    (n) => {
      log.push(n);
      return n !== 3;
    },
  );
  expect(out).toStrictEqual({ selected: [0, 4], history: [[0], [0, 4]], skipped: [1, 2] });
  out.selected.pop();
  expect(out.history[1]).toStrictEqual([0, 4]);
  expect(log).toStrictEqual([1, 3, 4]);
  expect(selectionHistory<string>([], [], () => true)).toStrictEqual({
    selected: [],
    history: [],
    skipped: [],
  });
  expect(toggleItem([NaN, 0, NaN], NaN)).toStrictEqual([0]);
  const a = { id: 0 };
  const b = { id: 0 };
  expect(toggleItem([a, b, a], a)[0]).toBe(b);
});

test("selectionCounts の確認", () => {
  expect(
    selectionCounts(
      [1],
      [{ item: 1 }, { item: 2, enabled: false }, { item: 3 }, { item: 4 }],
      (n) => n % 2 === 1,
    ),
  ).toStrictEqual({ selected: 1, applied: 2, skipped: 2 });
  expect(
    selectionCounts([], [{ item: "A" }, { item: "B" }, { item: "A" }], () => true),
  ).toStrictEqual({ selected: 1, applied: 3, skipped: 0 });
  expect(selectionCounts([false], [], () => true)).toStrictEqual({
    selected: 1,
    applied: 0,
    skipped: 0,
  });
});

test("変更データと集計対象の定義", () => {
  expect(COUNTERS).toStrictEqual({ selected: 0, applied: 0, skipped: 0 });
  expectTypeOf<Change<number>>().toEqualTypeOf<{ item: number; enabled: boolean; note: string }>();
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(toggleItem).toEqualTypeOf<<T>(items: readonly T[], item: T) => T[]>();
  expectTypeOf(toggleItem<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(toggleItem<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
  expectTypeOf(selectionHistory).toEqualTypeOf<
    <T>(
      items: readonly T[],
      changes: readonly [T, boolean][],
      accept: (item: T) => boolean,
    ) => { selected: T[]; history: T[][]; skipped: number[] }
  >();
  expectTypeOf(selectionHistory<number>).returns.toEqualTypeOf<{
    selected: number[];
    history: number[][];
    skipped: number[];
  }>();
  expectTypeOf(selectionHistory<{ id: number; active: boolean }>).returns.toEqualTypeOf<{
    selected: { id: number; active: boolean }[];
    history: { id: number; active: boolean }[][];
    skipped: number[];
  }>();
  expectTypeOf(selectionCounts).toEqualTypeOf<
    <T>(
      items: readonly T[],
      changes: readonly (Pick<Change<T>, "item"> & Partial<Pick<Change<T>, "enabled">>)[],
      accept: (item: T) => boolean,
    ) => Record<keyof typeof COUNTERS, number>
  >();
  expectTypeOf(selectionCounts<number>).returns.toEqualTypeOf<
    Record<keyof typeof COUNTERS, number>
  >();
  expectTypeOf(selectionCounts<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    Record<keyof typeof COUNTERS, number>
  >();
});

test("指定された型の作り方を確認する", () => {
  const tagsselectionCounts = typeOperators(source, "selectionCounts");
  expect(tagsselectionCounts, "selectionCounts").toContain("Pick");
  expect(tagsselectionCounts, "selectionCounts").toContain("Partial");
  expect(tagsselectionCounts, "selectionCounts").toContain("Record");
  expect(tagsselectionCounts, "selectionCounts").toContain("keyof");
  expect(tagsselectionCounts, "selectionCounts").toContain("typeof COUNTERS");
});
