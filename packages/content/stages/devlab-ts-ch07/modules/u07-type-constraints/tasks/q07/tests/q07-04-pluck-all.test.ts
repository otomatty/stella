// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { pluckAll } from "../src/q07-04-pluck-all";
test("問4 pluckAll", () => {
  const users = [{ name: "山田", age: 30 }];
  expect(pluckAll(users, "name")).toEqual(["山田"]);
  expectTypeOf(pluckAll(users, "age")).toEqualTypeOf<number[]>();
});

test("境界と組み合わせ", () => {
  expect(pluckAll([{ active: false }, { active: true }], "active")).toStrictEqual([false, true]);
  expect(
    pluckAll(
      [
        { id: 1, name: "星" },
        { id: 2, name: "月" },
      ],
      "name",
    ),
  ).toStrictEqual(["星", "月"]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(pluckAll).toEqualTypeOf<
    <T, K extends keyof T>(items: readonly T[], key: K) => T[K][]
  >();
  expectTypeOf(pluckAll<{ id: number; name: string }, "name">).returns.toEqualTypeOf<
    { id: number; name: string }["name"][]
  >();
  expectTypeOf(pluckAll<{ id: number; active: boolean }, "active">).returns.toEqualTypeOf<
    { id: number; active: boolean }["active"][]
  >();
});
