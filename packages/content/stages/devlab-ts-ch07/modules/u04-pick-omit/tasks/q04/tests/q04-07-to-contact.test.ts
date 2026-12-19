// このファイルは書き換えないでください
import source from "../src/q04-07-to-contact.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { toContact, type User } from "../src/q04-07-to-contact";
test("問7 toContact", () => {
  const user: User = { id: 1, name: "山田", email: "y@example.com", password: "x", age: 30 };
  expect(toContact(user)).toStrictEqual({ name: "山田", email: "y@example.com" });
  expectTypeOf(toContact).parameters.toEqualTypeOf<[User]>();
  expectTypeOf(toContact).returns.toEqualTypeOf<Pick<User, "name" | "email">>();
});

test("境界と組み合わせ", () => {
  expect(
    toContact(Object.freeze({ id: 2, name: "太郎", email: "a", age: 0, password: "x" })),
  ).toStrictEqual({ name: "太郎", email: "a" });
});

test("指定された型の作り方を確認する", () => {
  const tagstoContact = typeOperators(source, "toContact");
  expect(tagstoContact, "toContact").toContain("Pick");
});
