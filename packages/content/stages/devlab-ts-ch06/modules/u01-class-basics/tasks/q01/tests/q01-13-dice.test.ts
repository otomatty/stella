// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { Dice } from "../src/q01-13-dice";

test("問13 Dice", () => {
  const d = new Dice(6);
  expect(d.isValid(6)).toBe(true);
  expect(d.isValid(7)).toBe(false);
  expect(d.isValid(1.5)).toBe(false);
  expectTypeOf(Dice).constructorParameters.toEqualTypeOf<[faces: number]>();
  expectTypeOf<Dice["isValid"]>().toEqualTypeOf<(n: number) => boolean>();
});

test("状態の変化と境界", () => {
  expect(new Dice(4).total(-1, 0, 1, 2, 1.5, 4, 5)).toBe(7);
  expect(new Dice(2).total()).toBe(0);
  expect(new Dice(8).total(8, 8)).toBe(16);
});
