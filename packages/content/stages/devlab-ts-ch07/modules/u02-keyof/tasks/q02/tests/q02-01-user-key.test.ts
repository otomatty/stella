// このファイルは書き換えないでください
import source from "../src/q02-01-user-key.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type UserKey } from "../src/q02-01-user-key";
test("問1 UserKey", () => {
  expectTypeOf<UserKey>().toEqualTypeOf<"id" | "name" | "email" | "age">();
});

test("指定された型の作り方を確認する", () => {
  const tagsUserKey = typeOperators(source, "UserKey");
  expect(tagsUserKey, "UserKey").toContain("keyof");
});
