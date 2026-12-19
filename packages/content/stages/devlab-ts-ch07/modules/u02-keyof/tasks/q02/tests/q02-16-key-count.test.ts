// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { keyCount, inspectKeys, type User } from "../src/q02-16-key-count";
test("問16 keyCount", () => {
  expect(keyCount({ a: 1, b: 2 })).toBe(2);
  expect(keyCount({})).toBe(0);
  expectTypeOf(keyCount).parameters.toEqualTypeOf<[object]>();
  expectTypeOf(keyCount).returns.toEqualTypeOf<number>();
});

test("inspectKeys の確認", () => {
  expect(
    inspectKeys({ id: 7, name: "空", age: 0, email: "a" }, ["email", "id", "email"]),
  ).toStrictEqual({ count: 2, missing: ["name", "age"] });
  expect(inspectKeys({ id: 5, name: "水", age: 3, email: "b" }, [])).toStrictEqual({
    count: 0,
    missing: ["id", "name", "email", "age"],
  });
  expect(
    inspectKeys({ id: 6, name: "海", age: 3, email: "b" }, ["age", "email", "name", "id"]),
  ).toStrictEqual({ count: 4, missing: [] });
  expectTypeOf(inspectKeys).toEqualTypeOf<
    (user: User, requested: readonly (keyof User)[]) => { count: number; missing: (keyof User)[] }
  >();
});
