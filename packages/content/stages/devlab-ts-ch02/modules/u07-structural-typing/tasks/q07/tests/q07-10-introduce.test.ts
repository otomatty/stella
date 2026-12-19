// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { introduce, type Cat, type Dog, adultLabel } from "../src/q07-10-introduce";
test("問10 introduce", () => {
  const cat: Cat = { name: "ミケ", age: 3, meow: "ニャー" };
  const dog: Dog = { name: "ポチ", age: 5, breed: "柴" };
  expect(introduce(cat)).toBe("ミケ（3歳）");
  expect(introduce(dog)).toBe("ポチ（5歳）");
  expectTypeOf(introduce).parameters.toEqualTypeOf<[{ name: string; age: number }]>();
  expectTypeOf(introduce).returns.toEqualTypeOf<string>();
});

test("必要な項目だけでも、ほかの項目があっても受け付ける", () => {
  const minimal = { name: "芽", age: 0 };
  const extended = Object.freeze({ ...minimal, note: "追加の情報" });
  expect(introduce(minimal)).toBe("芽（0歳）");
  expect(introduce(extended)).toBe("芽（0歳）");
});

test("adultLabel の確認", () => {
  expect(adultLabel({ name: "山", age: 18 })).toBe("山（18歳）・成人");
  expect(adultLabel(Object.freeze({ name: "海", age: 17, extra: true }))).toBe(
    "海（17歳）・未成年",
  );
  expectTypeOf(adultLabel).toEqualTypeOf<(x: { name: string; age: number }) => string>();
});
