// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { Purse } from "../src/q01-08-purse";

test("問8 Purse", () => {
  const purse = new Purse(500);
  expect(purse.spend(800)).toBe(false);
  expect(purse.spend(300)).toBe(true);
  expect(purse.money).toBe(200);
  expectTypeOf(Purse).constructorParameters.toEqualTypeOf<[money: number]>();
  expectTypeOf<Purse["spend"]>().toEqualTypeOf<(amount: number) => boolean>();
});

test("境界と組み合わせ", () => {
  const p = new Purse(50);
  expect(p.spend(-1)).toBe(false);
  expect(p.spend(50)).toBe(true);
  expect(p.spend(1)).toBe(false);
  expect(p.money).toBe(0);
});
