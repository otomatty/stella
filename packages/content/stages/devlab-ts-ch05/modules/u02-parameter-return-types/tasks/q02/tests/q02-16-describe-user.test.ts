// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { describeUser, receiveUser } from "../src/q02-16-describe-user";
test("問16 describeUser", () => {
  expect(describeUser({ name: "山田", age: 30 })).toBe("山田（30歳）");
  expectTypeOf(describeUser).parameters.toEqualTypeOf<[{ name: string; age: number }]>();
  expectTypeOf(describeUser).returns.toEqualTypeOf<string>();
});

test("receiveUser の確認", () => {
  expect(receiveUser([], { name: "A", age: 17 })).toBe(false);
  expect(receiveUser([], { name: " ", age: 20 })).toBe(false);
  expectTypeOf(receiveUser).toEqualTypeOf<
    (log: string[], user: { name: string; age: number }) => boolean
  >();
  const log = ["先"];
  expect(receiveUser(log, Object.freeze({ name: " 山 ", age: 18 }))).toBe(true);
  expect(receiveUser(log, { name: "", age: 25 })).toBe(false);
  expect(log).toStrictEqual(["先", "山（18歳）"]);
});
