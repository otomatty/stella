// このファイルは書き換えないでください
import source from "../src/q03-08-change-email.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { changeEmail, type User } from "../src/q03-08-change-email";
test("問8 changeEmail", () => {
  const user: User = { id: 1, name: "山田", age: 30, email: "y@example.com" };
  expect(changeEmail(user, "new@example.com")).toEqual({
    id: 1,
    name: "山田",
    age: 30,
    email: "new@example.com",
  });
  expect(user.email).toBe("y@example.com");
  expectTypeOf(changeEmail).parameters.toEqualTypeOf<[User, string]>();
  expectTypeOf(changeEmail).returns.toEqualTypeOf<User>();
});

test("元の情報を保ったまま指定の項目だけを更新する", () => {
  const original = Object.freeze({ id: 2, name: "花", age: 0, email: "x@y" });
  const changed = changeEmail(original, "");
  expect(changed).not.toBe(original);
  expect(changed).toStrictEqual({ ...original, email: "" });
});

test("スプレッド構文で新しいオブジェクトを作る", () => {
  const fn = declaration(source, "changeEmail");
  expect(nodes(fn.body, "SpreadElement").length).toBeGreaterThan(0);
});
