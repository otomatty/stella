// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { ageNextYear, type Cat, type Dog } from "../src/q07-03-age-next-year";
test("問3 ageNextYear", () => {
  const cat: Cat = { name: "ミケ", age: 3, meow: "ニャー" };
  const dog: Dog = { name: "ポチ", age: 5, breed: "柴" };
  expect(ageNextYear(cat)).toBe(4);
  expect(ageNextYear(dog)).toBe(6);
  expectTypeOf(ageNextYear).parameters.toEqualTypeOf<[{ age: number }]>();
  expectTypeOf(ageNextYear).returns.toEqualTypeOf<number>();
});

test("必要な項目だけでも、ほかの項目があっても受け付ける", () => {
  const minimal = { age: 0 };
  const extended = Object.freeze({ ...minimal, note: "追加の情報" });
  expect(ageNextYear(minimal)).toBe(1);
  expect(ageNextYear(extended)).toBe(1);
});
