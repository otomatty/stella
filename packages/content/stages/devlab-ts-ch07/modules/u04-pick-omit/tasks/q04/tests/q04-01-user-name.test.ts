// このファイルは書き換えないでください
import source from "../src/q04-01-user-name.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type UserName } from "../src/q04-01-user-name";
test("問1 UserName", () => {
  expectTypeOf<UserName>().toEqualTypeOf<{ name: string }>();
});

test("指定された型の作り方を確認する", () => {
  const tagsUserName = typeOperators(source, "UserName");
  expect(tagsUserName, "UserName").toContain("Pick");
});
