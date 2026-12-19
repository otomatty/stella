// このファイルは書き換えないでください
import source from "../src/q04-17-login.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { login, type User, type Credentials, accountView } from "../src/q04-17-login";
test("問17 login", () => {
  const users: User[] = [{ id: 1, name: "山田", email: "y@example.com", password: "x", age: 30 }];
  expect(login(users, { email: "y@example.com", password: "x" })).toStrictEqual({
    id: 1,
    name: "山田",
    email: "y@example.com",
    age: 30,
  });
  expect(login(users, { email: "y@example.com", password: "ng" })).toBeUndefined();
  expectTypeOf<Credentials>().toEqualTypeOf<{ email: string; password: string }>();
  expectTypeOf(login).parameters.toEqualTypeOf<[readonly User[], Credentials]>();
  expectTypeOf(login).returns.toEqualTypeOf<Omit<User, "password"> | undefined>();
});

test("accountView の確認", () => {
  expectTypeOf(accountView).toEqualTypeOf<
    (
      users: readonly User[],
      credentials: Credentials,
      change: Partial<Pick<User, "name" | "age">>,
    ) => Readonly<Omit<User, "password">> | undefined
  >();
  const src = Object.freeze({ id: 1, name: "花", email: "b", age: 30, password: "y" });
  const patch = { age: 0, password: "x", email: "c" };
  const x = accountView([src], { email: "b", password: "y" }, patch);
  expect(x).toStrictEqual({ id: 1, name: "花", age: 0, email: "b" });
  expect(Object.isFrozen(x)).toBe(true);
  expect(accountView([src], { email: "b", password: "x" }, {})).toBeUndefined();
  expect(accountView([src], { email: "a", password: "y" }, {})).toBeUndefined();
});

test("指定された型の作り方を確認する", () => {
  const tagsCredentials = typeOperators(source, "Credentials");
  expect(tagsCredentials, "Credentials").toContain("Pick");
  const tagslogin = typeOperators(source, "login");
  expect(tagslogin, "login").toContain("Omit");
});
