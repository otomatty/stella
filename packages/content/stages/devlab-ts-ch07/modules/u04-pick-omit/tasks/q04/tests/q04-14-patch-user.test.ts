// このファイルは書き換えないでください
import source from "../src/q04-14-patch-user.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { patchUser, type UserPatch, type User } from "../src/q04-14-patch-user";
test("問14 patchUser", () => {
  expectTypeOf<UserPatch>().toEqualTypeOf<{ name?: string; email?: string; age?: number }>();
  const user: User = { id: 1, name: "山田", email: "y@example.com", password: "x", age: 30 };
  expect(patchUser(user, { age: 31 })).toEqual({ ...user, age: 31 });
  expectTypeOf(patchUser).parameters.toEqualTypeOf<[User, UserPatch]>();
  expectTypeOf(patchUser).returns.toEqualTypeOf<User>();
});

test("境界と組み合わせ", () => {
  const u = Object.freeze({ id: 1, name: "花", email: "b", age: 30, password: "y" });
  expect(patchUser(u, { age: 0, name: "" })).toStrictEqual({ ...u, age: 0, name: "" });
  expect(patchUser(u, {})).not.toBe(u);
});

test("指定された型の作り方を確認する", () => {
  const tagsUserPatch = typeOperators(source, "UserPatch");
  expect(tagsUserPatch, "UserPatch").toContain("Partial");
  expect(tagsUserPatch, "UserPatch").toContain("Pick");
});
