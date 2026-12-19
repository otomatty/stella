// このファイルは書き換えないでください
import source from "../src/q02-14-different-keys.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { differentKeys, type User, changes } from "../src/q02-14-different-keys";
test("問14 differentKeys", () => {
  const a: User = { id: 1, name: "山田", email: "y@example.com", age: 30 };
  expect(differentKeys(a, { ...a, age: 31 })).toEqual(["age"]);
  expect(differentKeys(a, a)).toEqual([]);
  expectTypeOf(differentKeys).parameters.toEqualTypeOf<[User, User]>();
  expectTypeOf(differentKeys).returns.toEqualTypeOf<("id" | "name" | "email" | "age")[]>();
});

test("changes の確認", () => {
  expect(
    changes({ id: 5, name: "水", age: 3, email: "b" }, { id: 6, name: "海", age: 3, email: "b" }),
  ).toStrictEqual(["id: 5 → 6", "name: 水 → 海"]);
  expect(
    changes({ id: 7, name: "空", age: 0, email: "a" }, { id: 7, name: "空", age: 0, email: "a" }),
  ).toStrictEqual([]);
  expectTypeOf(changes).toEqualTypeOf<(before: User, after: User) => string[]>();
});

test("指定された型の作り方を確認する", () => {
  const tagsdifferentKeys = typeOperators(source, "differentKeys");
  expect(tagsdifferentKeys, "differentKeys").toContain("keyof");
});
