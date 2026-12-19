// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { assertUser, type User, adultLabel } from "../src/q09-16-assert-user";
test("問16 assertUser", () => {
  expect(() => {
    assertUser({});
  }).toThrow("User ではありません");
  expect(() => {
    assertUser({ name: "山田", age: 30 });
  }).not.toThrow();
  expectTypeOf(assertUser).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(assertUser).asserts.toEqualTypeOf<User>();
});

test("adultLabel の確認", () => {
  expect(adultLabel({ name: " 空 ", age: 18 })).toBe("空（18歳）");
  expect(adultLabel({ name: "海", age: 0 }, 0)).toBe("海（0歳）");
  expect(adultLabel({ name: "川", age: 17 })).toBe(null);
  expect(() => adultLabel({ name: "A", age: "20" })).toThrow("User ではありません");
  expectTypeOf(adultLabel).toEqualTypeOf<(value: unknown, min?: number) => string | null>();
});
