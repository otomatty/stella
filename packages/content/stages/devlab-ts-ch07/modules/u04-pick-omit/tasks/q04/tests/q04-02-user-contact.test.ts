// このファイルは書き換えないでください
import source from "../src/q04-02-user-contact.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type UserContact } from "../src/q04-02-user-contact";
test("問2 UserContact", () => {
  expectTypeOf<UserContact>().toEqualTypeOf<{ name: string; email: string }>();
});

test("指定された型の作り方を確認する", () => {
  const tagsUserContact = typeOperators(source, "UserContact");
  expect(tagsUserContact, "UserContact").toContain("Pick");
});
