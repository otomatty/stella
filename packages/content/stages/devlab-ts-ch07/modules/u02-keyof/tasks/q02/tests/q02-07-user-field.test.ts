// このファイルは書き換えないでください
import source from "../src/q02-07-user-field.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { userField, type User } from "../src/q02-07-user-field";
test("問7 userField", () => {
  const user: User = { id: 1, name: "山田", email: "y@example.com", age: 30 };
  expect(userField(user, "name")).toBe("山田");
  expect(userField(user, "age")).toBe(30);
  expectTypeOf(userField).parameters.toEqualTypeOf<[User, "id" | "name" | "email" | "age"]>();
  expectTypeOf(userField).returns.toEqualTypeOf<string | number>();
});

test("境界と組み合わせ", () => {
  expect(userField({ id: 7, name: "空", age: 0, email: "a" }, "age")).toBe(0);
  expect(userField({ id: 5, name: "水", age: 3, email: "b" }, "email")).toBe("b");
});

test("指定された型の作り方を確認する", () => {
  const tagsuserField = typeOperators(source, "userField");
  expect(tagsuserField, "userField").toContain("keyof");
});
