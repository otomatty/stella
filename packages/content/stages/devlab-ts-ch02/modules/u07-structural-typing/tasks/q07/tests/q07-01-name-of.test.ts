// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { nameOf, type Cat, type Robot } from "../src/q07-01-name-of";
test("問1 nameOf", () => {
  const cat: Cat = { name: "ミケ", age: 3, meow: "ニャー" };
  const robot: Robot = { name: "R2", version: 2 };
  expect(nameOf(cat)).toBe("ミケ");
  expect(nameOf(robot)).toBe("R2");
  expectTypeOf(nameOf).parameters.toEqualTypeOf<[{ name: string }]>();
  expectTypeOf(nameOf).returns.toEqualTypeOf<string>();
});

test("必要な項目だけでも、ほかの項目があっても受け付ける", () => {
  const minimal = { name: "木" };
  const extended = Object.freeze({ ...minimal, note: "追加の情報" });
  expect(nameOf(minimal)).toBe("木");
  expect(nameOf(extended)).toBe("木");
});
