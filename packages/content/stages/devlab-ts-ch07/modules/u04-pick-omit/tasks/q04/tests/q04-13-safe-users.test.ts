// このファイルは書き換えないでください
import source from "../src/q04-13-safe-users.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { safeUsers, type User, directory } from "../src/q04-13-safe-users";
test("問13 safeUsers", () => {
  const users: User[] = [{ id: 1, name: "山田", email: "y@example.com", password: "x", age: 30 }];
  expect(safeUsers(users)).toStrictEqual([
    { id: 1, name: "山田", email: "y@example.com", age: 30 },
  ]);
  expectTypeOf(safeUsers).parameters.toEqualTypeOf<[readonly User[]]>();
  expectTypeOf(safeUsers).returns.toEqualTypeOf<Omit<User, "password">[]>();
});

test("directory の確認", () => {
  expectTypeOf(directory).toEqualTypeOf<
    (users: readonly User[], minAge: number) => Readonly<Omit<User, "password">>[]
  >();
  const xs = Object.freeze([
    { id: 2, name: "太郎", email: "a", age: 0, password: "x" },
    { id: 1, name: "花", email: "b", age: 30, password: "y" },
  ]);
  const out = directory(xs, 30);
  expect(out).toStrictEqual([{ id: 1, name: "花", age: 30, email: "b" }]);
  expect(Object.isFrozen(out[0])).toBe(true);
  expect(directory(xs, 31)).toStrictEqual([]);
  expect(directory(xs, 0).map((x) => x.id)).toStrictEqual([2, 1]);
});

test("指定された型の作り方を確認する", () => {
  const tagssafeUsers = typeOperators(source, "safeUsers");
  expect(tagssafeUsers, "safeUsers").toContain("Omit");
});
