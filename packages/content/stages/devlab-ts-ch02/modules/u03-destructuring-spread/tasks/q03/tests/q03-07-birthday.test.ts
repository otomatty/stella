// このファイルは書き換えないでください
import source from "../src/q03-07-birthday.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { birthday, type User } from "../src/q03-07-birthday";
test("問7 birthday", () => {
  const user: User = { id: 1, name: "山田", age: 30, email: "y@example.com" };
  expect(birthday(user).age).toBe(31);
  expect(user.age).toBe(30);
  expectTypeOf(birthday).parameters.toEqualTypeOf<[User]>();
  expectTypeOf(birthday).returns.toEqualTypeOf<User>();
});

test("元の情報を保ったまま指定の項目だけを更新する", () => {
  const original = Object.freeze({ id: 2, name: "花", age: 0, email: "x@y" });
  const changed = birthday(original);
  expect(changed).not.toBe(original);
  expect(changed).toStrictEqual({ ...original, age: 1 });
});

test("スプレッド構文で新しいオブジェクトを作る", () => {
  const fn = declaration(source, "birthday");
  expect(nodes(fn.body, "SpreadElement").length).toBeGreaterThan(0);
});
