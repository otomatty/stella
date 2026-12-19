// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { hasLongName, type Robot, type Product, longNames } from "../src/q07-16-has-long-name";
test("問16 hasLongName", () => {
  const robot: Robot = { name: "R2", version: 2 };
  const product: Product = { name: "ゴールデンデリシャス", price: 300, stock: 1 };
  expect(hasLongName(robot, 3)).toBe(false);
  expect(hasLongName(product, 3)).toBe(true);
  expectTypeOf(hasLongName).parameters.toEqualTypeOf<[{ name: string }, number]>();
  expectTypeOf(hasLongName).returns.toEqualTypeOf<boolean>();
});

test("longNames の確認", () => {
  expect(longNames([{ name: " A " }, { name: " Bee " }, { name: "Cat" }], 2)).toStrictEqual([
    [1, "Bee"],
    [2, "Cat"],
  ]);
  expect(longNames([{ name: "ab" }], 2)).toStrictEqual([]);
  expectTypeOf(longNames).toEqualTypeOf<
    (rows: readonly { name: string }[], max: number) => [number, string][]
  >();
  const mixed = [
    { name: "Long", version: 1 },
    { name: "X", price: 100 },
  ];
  expect(longNames(mixed, 1)).toStrictEqual([[0, "Long"]]);
});
