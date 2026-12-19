// このファイルは書き換えないでください
import source from "../src/q04-16-find-contact.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { findContact, type User, contacts } from "../src/q04-16-find-contact";
test("問16 findContact", () => {
  const users: User[] = [{ id: 1, name: "山田", email: "y@example.com", password: "x", age: 30 }];
  expect(findContact(users, 1)).toStrictEqual({ name: "山田", email: "y@example.com" });
  expect(findContact(users, 2)).toBeUndefined();
  expectTypeOf(findContact).parameters.toEqualTypeOf<[readonly User[], number]>();
  expectTypeOf(findContact).returns.toEqualTypeOf<Pick<User, "name" | "email"> | undefined>();
});

test("contacts の確認", () => {
  expectTypeOf(contacts).toEqualTypeOf<
    (
      users: readonly User[],
      ids: readonly number[],
      missing: (id: number) => void,
    ) => Pick<User, "name" | "email">[]
  >();
  const bad: number[] = [];
  const out = contacts(
    [
      { id: 2, name: "太郎", email: "a", age: 0, password: "x" },
      { id: 1, name: "花", email: "b", age: 30, password: "y" },
    ],
    [1, 9, 1, 9, 2],
    (id) => {
      bad.push(id);
    },
  );
  expect(out).toStrictEqual([
    { name: "花", email: "b" },
    { name: "太郎", email: "a" },
  ]);
  expect(bad).toStrictEqual([9]);
  expect(
    contacts([], [], (id) => {
      bad.push(id);
    }),
  ).toStrictEqual([]);
});

test("指定された型の作り方を確認する", () => {
  const tagsfindContact = typeOperators(source, "findContact");
  expect(tagsfindContact, "findContact").toContain("Pick");
});
