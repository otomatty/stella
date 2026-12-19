// このファイルは書き換えないでください
import source from "../src/q04-10-create-user.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { createUser, type User, register } from "../src/q04-10-create-user";
test("問10 createUser", () => {
  expect(createUser({ name: "山田", email: "y@example.com", password: "x", age: 30 }, 7)).toEqual({
    id: 7,
    name: "山田",
    email: "y@example.com",
    password: "x",
    age: 30,
  });
  expectTypeOf(createUser).parameters.toEqualTypeOf<[Omit<User, "id">, number]>();
  expectTypeOf(createUser).returns.toEqualTypeOf<User>();
});

test("register の確認", () => {
  expect(
    register(Object.freeze({ name: "空", age: 0, password: "p", email: "a" }), 2),
  ).toStrictEqual({ id: 2, name: "空" });
  expect(register({ name: "星", age: 18, password: "x", email: "b" }, 0)).toStrictEqual({
    id: 0,
    name: "星",
  });
  expectTypeOf(register).toEqualTypeOf<
    (input: Omit<User, "id">, id: number) => Pick<User, "id" | "name">
  >();
});

test("指定された型の作り方を確認する", () => {
  const tagscreateUser = typeOperators(source, "createUser");
  expect(tagscreateUser, "createUser").toContain("Omit");
});
