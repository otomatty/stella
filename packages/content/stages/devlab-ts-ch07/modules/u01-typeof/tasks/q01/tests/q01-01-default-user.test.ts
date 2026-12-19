// このファイルは書き換えないでください
import source from "../src/q01-01-default-user.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type DefaultUser } from "../src/q01-01-default-user";
test("問1 DefaultUser", () => {
  expectTypeOf<DefaultUser>().toEqualTypeOf<{ name: string; age: number; admin: boolean }>();
});

test("指定された型の作り方を確認する", () => {
  const tagsDefaultUser = typeOperators(source, "DefaultUser");
  expect(tagsDefaultUser, "DefaultUser").toContain("typeof DEFAULT_USER");
});
