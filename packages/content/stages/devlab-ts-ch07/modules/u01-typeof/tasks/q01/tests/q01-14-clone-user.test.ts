// このファイルは書き換えないでください
import source from "../src/q01-14-clone-user.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { cloneUser, DEFAULT_USER, guests } from "../src/q01-14-clone-user";
test("問14 cloneUser", () => {
  const copied = cloneUser();
  expect(copied).toEqual(DEFAULT_USER);
  expect(copied).not.toBe(DEFAULT_USER);
  expectTypeOf(cloneUser).parameters.toEqualTypeOf<[]>();
  expectTypeOf(cloneUser).returns.toEqualTypeOf<{ name: string; age: number; admin: boolean }>();
});

test("guests の確認", () => {
  expectTypeOf(guests).toEqualTypeOf<(names: readonly string[]) => (typeof DEFAULT_USER)[]>();
  const list = guests([" 甲 ", " ", "乙"]);
  expect(list).toStrictEqual([
    { name: "甲", age: 0, admin: false },
    { name: "乙", age: 0, admin: false },
  ]);
  expect(list[0]).not.toBe(list[1]);
  expect(DEFAULT_USER.name).toBe("ゲスト");
  expect(guests([])).toStrictEqual([]);
});

test("指定された型の作り方を確認する", () => {
  const tagscloneUser = typeOperators(source, "cloneUser");
  expect(tagscloneUser, "cloneUser").toContain("typeof DEFAULT_USER");
});
