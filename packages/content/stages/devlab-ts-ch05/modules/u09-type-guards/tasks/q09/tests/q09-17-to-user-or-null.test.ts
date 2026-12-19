// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { toUserOrNull, type User, validUserNames } from "../src/q09-17-to-user-or-null";
test("問17 toUserOrNull", () => {
  expect(toUserOrNull({ name: "山田", age: 30 })).toEqual({ name: "山田", age: 30 });
  expect(toUserOrNull("x")).toBeNull();
  expectTypeOf(toUserOrNull).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(toUserOrNull).returns.toEqualTypeOf<User | null>();
});

test("validUserNames の確認", () => {
  expect(
    validUserNames([
      null,
      { name: "A", age: 18 },
      { name: "A", age: 50 },
      { name: "B", age: "30" },
    ]),
  ).toStrictEqual(["A", "A"]);
  expect(validUserNames([{ name: "B", age: 0 }], 0)).toStrictEqual(["B"]);
  expect(validUserNames([])).toStrictEqual([]);

  expectTypeOf(validUserNames).toEqualTypeOf<
    (values: readonly unknown[], min?: number) => string[]
  >();
});
