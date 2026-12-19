// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { nameLength, type Dog } from "../src/q07-02-name-length";
test("問2 nameLength", () => {
  const dog: Dog = { name: "ポチ", age: 5, breed: "柴" };
  expect(nameLength(dog)).toBe(2);
  expectTypeOf(nameLength).parameters.toEqualTypeOf<[{ name: string }]>();
  expectTypeOf(nameLength).returns.toEqualTypeOf<number>();
});

test("必要な項目だけでも、ほかの項目があっても受け付ける", () => {
  const minimal = { name: "" };
  const extended = Object.freeze({ ...minimal, note: "追加の情報" });
  expect(nameLength(minimal)).toBe(0);
  expect(nameLength(extended)).toBe(0);
});
