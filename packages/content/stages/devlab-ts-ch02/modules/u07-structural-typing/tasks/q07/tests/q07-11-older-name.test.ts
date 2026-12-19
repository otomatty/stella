// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { olderName, type Cat, type Dog, senior } from "../src/q07-11-older-name";
test("問11 olderName", () => {
  const cat: Cat = { name: "ミケ", age: 3, meow: "ニャー" };
  const dog: Dog = { name: "ポチ", age: 5, breed: "柴" };
  expect(olderName(cat, dog)).toBe("ポチ");
  expect(olderName(dog, cat)).toBe("ポチ");
  expectTypeOf(olderName).parameter(0).toEqualTypeOf<{ name: string; age: number }>();
  expectTypeOf(olderName).parameter(1).toEqualTypeOf<{ name: string; age: number }>();
  expectTypeOf(olderName).parameters.toHaveProperty("length").toEqualTypeOf<2>();
  expectTypeOf(olderName).returns.toEqualTypeOf<string>();
});

test("senior の確認", () => {
  expect(senior({ name: "空", age: 2 }, { name: "月", age: 5 })).toStrictEqual({
    name: "月",
    gap: 3,
  });
  expect(senior({ name: "空", age: 2 }, { name: "月", age: 2 })).toStrictEqual({
    name: "空",
    gap: 0,
  });
  expectTypeOf(senior).toEqualTypeOf<
    (
      a: { name: string; age: number },
      b: { name: string; age: number },
    ) => { name: string; gap: number }
  >();
});
