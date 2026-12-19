// このファイルは書き換えないでください
import source from "../src/q02-12-is-user-key.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { isUserKey, userKeys, type User } from "../src/q02-12-is-user-key";
test("問12 isUserKey", () => {
  expect(isUserKey("email")).toBe(true);
  expect(isUserKey("password")).toBe(false);
  expectTypeOf(isUserKey).guards.toEqualTypeOf<"id" | "name" | "email" | "age">();
});

test("境界と組み合わせ", () => {
  expect(isUserKey("id")).toBe(true);
  expect(isUserKey("age")).toBe(true);
  expect(isUserKey("name")).toBe(true);
  expect(isUserKey("toString")).toBe(false);
  expect(isUserKey("")).toBe(false);
});

test("userKeys の確認", () => {
  expect(userKeys(["age", "role", "name", "age", "id"])).toStrictEqual(["age", "name", "id"]);
  expect(userKeys(["x", ""])).toStrictEqual([]);
  expectTypeOf(userKeys).toEqualTypeOf<(texts: readonly string[]) => (keyof User)[]>();
});

test("指定された型の作り方を確認する", () => {
  const tagsisUserKey = typeOperators(source, "isUserKey");
  expect(tagsisUserKey, "isUserKey").toContain("keyof");
});
