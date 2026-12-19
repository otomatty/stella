// このファイルは書き換えないでください
import source from "../src/q03-01-cat.ts?raw";
import { contract, concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type Named, Cat } from "../src/q03-01-cat";

test("問1 Named", () => {
  const cat: Named = new Cat("ミケ");
  expect(cat.name).toBe("ミケ");
  expect(new Cat("ミケ").meow()).toBe("ミケ: ニャー");
  expectTypeOf<Named>().toEqualTypeOf<{ name: string }>();
});

test("境界と組み合わせ", () => {
  expect(new Cat("ソラ").meow()).toBe("ソラ: ニャー");
});

test("interface と実装・継承の宣言", () => {
  expect(contract(source, "Named")).toBe(true);
  expect(concrete(source, "Cat").interfaces).toContain("Named");
});
