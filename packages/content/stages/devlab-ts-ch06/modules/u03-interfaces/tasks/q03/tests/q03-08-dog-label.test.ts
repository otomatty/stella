// このファイルは書き換えないでください
import source from "../src/q03-08-dog-label.ts?raw";
import { contract } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type Animal, type Dog, dogLabel } from "../src/q03-08-dog-label";

test("問8 dogLabel", () => {
  expect(dogLabel({ name: "ポチ", breed: "柴" })).toBe("ポチ（柴）");
  const dog: Dog = { name: "ポチ", breed: "柴" };
  const animal: Animal = dog;
  expect(animal.name).toBe("ポチ");
  expectTypeOf<Dog>().toEqualTypeOf<{ name: string; breed: string }>();
  expectTypeOf(dogLabel).parameters.toEqualTypeOf<[Dog]>();
  expectTypeOf(dogLabel).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(dogLabel({ name: "ライ", breed: "秋田" })).toBe("ライ（秋田）");
});

test("interface と実装・継承の宣言", () => {
  expect(contract(source, "Animal")).toBe(true);
  expect(contract(source, "Dog", "Animal")).toBe(true);
});
