// このファイルは書き換えないでください
import source from "../src/q03-10-make-user.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { makeUser, addUser } from "../src/q03-10-make-user";
test("問10 makeUser", () => {
  expect(makeUser("山田", 30)).toStrictEqual({ name: "山田", age: 30 });
  expect(makeUser("山田")).toStrictEqual({ name: "山田" });
  expectTypeOf(makeUser).parameters.toEqualTypeOf<[string, number?]>();
  expectTypeOf(makeUser).returns.toEqualTypeOf<{ name: string; age?: number }>();
});

test("境界と組み合わせ", () => {
  expect(makeUser("空", 0)).toStrictEqual({ name: "空", age: 0 });
});

test("addUser の確認", () => {
  expect(addUser([], " ")).toBe(false);
  expectTypeOf(addUser).toEqualTypeOf<
    (users: { name: string; age?: number }[], name: string, age?: number) => boolean
  >();
  const users: { name: string; age?: number }[] = [];
  expect(addUser(users, " 空 ")).toBe(true);
  expect(addUser(users, "月", 0)).toBe(true);
  expect(addUser(users, " ", 20)).toBe(false);
  expect(users).toStrictEqual([{ name: "空" }, { name: "月", age: 0 }]);
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "makeUser").params.filter((p) =>
      nodes(p, "Identifier").some((id) => Object.is(id, p) && id.optional === true),
    ).length,
  ).toBe(1);
});
