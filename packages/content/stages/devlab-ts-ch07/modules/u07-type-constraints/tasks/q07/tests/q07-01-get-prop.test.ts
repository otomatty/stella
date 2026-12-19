// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { getProp } from "../src/q07-01-get-prop";
test("問1 getProp", () => {
  const user = { name: "山田", age: 30 };
  expect(getProp(user, "age")).toBe(30);
  expectTypeOf(getProp(user, "age")).toEqualTypeOf<number>();
  expectTypeOf(getProp(user, "name")).toEqualTypeOf<string>();
  const call = () => {
    // @ts-expect-error email は user のプロパティではない
    getProp(user, "email");
  };
  expect(typeof call).toBe("function");
});

test("境界と組み合わせ", () => {
  expect(getProp({ active: false }, "active")).toBe(false);
  expect(getProp({ id: 0, name: "x" }, "id")).toBe(0);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(getProp).toEqualTypeOf<<T, K extends keyof T>(obj: T, key: K) => T[K]>();
  expectTypeOf(getProp<{ id: number; name: string }, "name">).returns.toEqualTypeOf<
    { id: number; name: string }["name"]
  >();
  expectTypeOf(getProp<{ id: number; active: boolean }, "active">).returns.toEqualTypeOf<
    { id: number; active: boolean }["active"]
  >();
});
