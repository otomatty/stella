// このファイルは書き換えないでください
import { expectTypeOf, expect, test } from "vitest";
import { updateById, revise } from "../src/q07-14-update-by-id";
test("問14 updateById", () => {
  const rows = [
    { id: 1, name: "a" },
    { id: 2, name: "b" },
  ];
  expect(updateById(rows, 1, { name: "z" })).toEqual([
    { id: 1, name: "z" },
    { id: 2, name: "b" },
  ]);
  expect(rows[0]?.name).toBe("a");
});

test("境界と組み合わせ", () => {
  const x = Object.freeze({ id: 1, active: true });
  const input = Object.freeze([x, { id: 2, active: true }, x]);
  const out = updateById(input, 1, { active: false });
  expect(out.map((t) => t.active)).toStrictEqual([false, true, false]);
  expect(out).not.toBe(input);
  expect(x.active).toBe(true);
  expect(updateById(input, 5, {})).toStrictEqual(input);
});

test("revise の確認", () => {
  expect(
    revise(
      [
        { id: 1, name: "星" },
        { id: 2, name: "月" },
      ],
      "name",
      [
        [1, "山"],
        [1, "海"],
        [3, "空"],
      ],
    ),
  ).toStrictEqual([
    { id: 1, name: "海" },
    { id: 2, name: "月" },
  ]);
  expect(revise([{ id: 0, ok: true }], "ok", [[0, false]])).toStrictEqual([{ id: 0, ok: false }]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(updateById).toEqualTypeOf<
    <T extends { id: number }>(items: readonly T[], id: number, patch: Partial<T>) => T[]
  >();
  expectTypeOf(updateById<{ id: number; name: string }>).returns.toEqualTypeOf<
    { id: number; name: string }[]
  >();
  expectTypeOf(updateById<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
  expectTypeOf(revise).toEqualTypeOf<
    <T extends { id: number }, K extends keyof T>(
      rows: readonly T[],
      key: K,
      changes: readonly [number, T[K]][],
    ) => T[]
  >();
  expectTypeOf(revise<{ id: number; name: string }, "name">).returns.toEqualTypeOf<
    { id: number; name: string }[]
  >();
  expectTypeOf(revise<{ id: number; active: boolean }, "active">).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
});
