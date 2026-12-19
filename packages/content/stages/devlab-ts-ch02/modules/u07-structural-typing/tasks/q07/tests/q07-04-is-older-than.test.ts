// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isOlderThan, type Dog } from "../src/q07-04-is-older-than";
test("問4 isOlderThan", () => {
  const dog: Dog = { name: "ポチ", age: 5, breed: "柴" };
  expect(isOlderThan(dog, 3)).toBe(true);
  expect(isOlderThan(dog, 5)).toBe(false);
  expectTypeOf(isOlderThan).parameters.toEqualTypeOf<[{ age: number }, number]>();
  expectTypeOf(isOlderThan).returns.toEqualTypeOf<boolean>();
});

test("必要な項目だけでも、ほかの項目があっても受け付ける", () => {
  const minimal = { age: 7 };
  const extended = Object.freeze({ ...minimal, note: "追加の情報" });
  expect(isOlderThan(minimal, 7)).toBe(false);
  expect(isOlderThan(extended, 7)).toBe(false);
});
