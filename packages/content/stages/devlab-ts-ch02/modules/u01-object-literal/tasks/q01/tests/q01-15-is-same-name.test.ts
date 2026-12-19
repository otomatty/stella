// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isSameName, sameMember } from "../src/q01-15-is-same-name";
test("問15 isSameName", () => {
  expect(isSameName({ name: "山田" }, { name: "山田" })).toBe(true);
  expect(isSameName({ name: "山田" }, { name: "佐藤" })).toBe(false);
  expectTypeOf(isSameName).parameter(0).toEqualTypeOf<{ name: string }>();
  expectTypeOf(isSameName).parameter(1).toEqualTypeOf<{ name: string }>();
  expectTypeOf(isSameName).parameters.toHaveProperty("length").toEqualTypeOf<2>();
  expectTypeOf(isSameName).returns.toEqualTypeOf<boolean>();
});

test("sameMember の確認", () => {
  expect(sameMember({ name: " Ada ", age: 20 }, { name: "ada", age: 20 })).toBe(true);
  expect(sameMember({ name: "Ada", age: 20 }, { name: "Ada", age: 21 })).toBe(false);
  expect(sameMember({ name: "A", age: 20 }, { name: "B", age: 20 })).toBe(false);
  expect(sameMember({ name: " ", age: 20 }, { name: "", age: 20 })).toBe(false);
  expectTypeOf(sameMember).toEqualTypeOf<
    (a: { name: string; age: number }, b: { name: string; age: number }) => boolean
  >();
});
