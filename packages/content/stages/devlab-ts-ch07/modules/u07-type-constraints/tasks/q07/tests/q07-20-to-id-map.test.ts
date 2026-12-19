// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { toIdMap, updateIndex } from "../src/q07-20-to-id-map";
test("問20 toIdMap", () => {
  const rows = [
    { id: 1, name: "a" },
    { id: 2, name: "b" },
  ];
  expect(toIdMap(rows)).toEqual({ 1: { id: 1, name: "a" }, 2: { id: 2, name: "b" } });
  expectTypeOf(toIdMap(rows)).toEqualTypeOf<Record<number, { id: number; name: string }>>();
});

test("updateIndex の確認", () => {
  const xs = Object.freeze([
    Object.freeze({ id: 1, name: "星" }),
    Object.freeze({ id: 2, name: "月" }),
  ]);
  const update = { id: 10, name: "風" };
  const result = updateIndex<{ id: number; name: string }, "name">(
    xs,
    [
      { id: 2, patch: update },
      { id: 7, patch: {} },
      { id: 2, patch: { name: "雪" } },
    ],
    "name",
  );
  expect(result).toStrictEqual({
    entries: { 1: { id: 1, name: "星" }, 2: { id: 2, name: "雪" } },
    values: ["風", "雪"],
    missing: [7],
  });
  expect(
    updateIndex([{ id: 0, ok: true }], [{ id: 0, patch: { ok: false } }], "ok").values,
  ).toStrictEqual([false]);
  expect(
    toIdMap([
      { id: 1, name: "星" },
      { id: 1, name: "後" },
    ]),
  ).toStrictEqual({ 1: { id: 1, name: "後" } });
  expect(toIdMap([])).toStrictEqual({});
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(toIdMap).toEqualTypeOf<
    <T extends { id: number }>(items: readonly T[]) => Record<number, T>
  >();
  expectTypeOf(toIdMap<{ id: number; name: string }>).returns.toEqualTypeOf<
    Record<number, { id: number; name: string }>
  >();
  expectTypeOf(toIdMap<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    Record<number, { id: number; active: boolean }>
  >();
  expectTypeOf(updateIndex).toEqualTypeOf<
    <T extends { id: number }, K extends keyof T>(
      items: readonly T[],
      edits: readonly { id: number; patch: Partial<Omit<T, "id">> }[],
      field: K,
    ) => { entries: Record<number, T>; values: T[K][]; missing: number[] }
  >();
  expectTypeOf(updateIndex<{ id: number; name: string }, "name">).returns.toEqualTypeOf<{
    entries: Record<number, { id: number; name: string }>;
    values: { id: number; name: string }["name"][];
    missing: number[];
  }>();
  expectTypeOf(updateIndex<{ id: number; active: boolean }, "active">).returns.toEqualTypeOf<{
    entries: Record<number, { id: number; active: boolean }>;
    values: { id: number; active: boolean }["active"][];
    missing: number[];
  }>();
});
