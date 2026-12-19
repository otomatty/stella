// このファイルは書き換えないでください
import source from "../src/q04-08-to-safe-user.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { toSafeUser, type User } from "../src/q04-08-to-safe-user";
test("問8 toSafeUser", () => {
  const user: User = { id: 1, name: "山田", email: "y@example.com", password: "x", age: 30 };
  expect(toSafeUser(user)).toStrictEqual({ id: 1, name: "山田", email: "y@example.com", age: 30 });
  expectTypeOf(toSafeUser).parameters.toEqualTypeOf<[User]>();
  expectTypeOf(toSafeUser).returns.toEqualTypeOf<Omit<User, "password">>();
});

test("境界と組み合わせ", () => {
  const x = Object.freeze({ id: 2, name: "太郎", email: "a", age: 0, password: "x" });
  const safe = toSafeUser(x);
  expect(safe).toStrictEqual({ id: 2, name: "太郎", email: "a", age: 0 });
  expect("password" in safe).toBe(false);
});

test("指定された型の作り方を確認する", () => {
  const tagstoSafeUser = typeOperators(source, "toSafeUser");
  expect(tagstoSafeUser, "toSafeUser").toContain("Omit");
});
