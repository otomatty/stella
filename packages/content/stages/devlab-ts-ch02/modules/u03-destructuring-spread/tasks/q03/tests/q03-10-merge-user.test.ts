// このファイルは書き換えないでください
import source from "../src/q03-10-merge-user.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { mergeUser, type User } from "../src/q03-10-merge-user";
test("問10 mergeUser", () => {
  const user: User = { id: 1, name: "山田", age: 30, email: "y@example.com" };
  expect(mergeUser(user, { name: "山田太郎", email: "t@example.com" })).toEqual({
    id: 1,
    name: "山田太郎",
    age: 30,
    email: "t@example.com",
  });
  expect(user.name).toBe("山田");
  expectTypeOf(mergeUser).parameters.toEqualTypeOf<[User, { name: string; email: string }]>();
  expectTypeOf(mergeUser).returns.toEqualTypeOf<User>();
});

test("境界と組み合わせ", () => {
  const old = Object.freeze({ id: 0, name: "あ", age: 30, email: "a@b" });
  const patch = Object.freeze({ name: "い", email: "b@c" });
  expect(mergeUser(old, patch)).toStrictEqual({ id: 0, name: "い", age: 30, email: "b@c" });
});

test("スプレッド構文で新しいオブジェクトを作る", () => {
  const fn = declaration(source, "mergeUser");
  expect(nodes(fn.body, "SpreadElement").length).toBeGreaterThan(0);
});
