// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { Money } from "../src/q01-17-money";

test("問17 Money", () => {
  const a = new Money(1000, "円");
  const sum = a.add(new Money(200, "円"));
  expect(sum.format()).toBe("1,200円");
  expect(a.amount).toBe(1000);
  expect(() => a.add(new Money(1, "ドル"))).toThrow("通貨が違います");
  expectTypeOf(Money).constructorParameters.toEqualTypeOf<[amount: number, currency: string]>();
  expectTypeOf<Money["add"]>().toEqualTypeOf<(other: Money) => Money>();
  expectTypeOf<Money["format"]>().toEqualTypeOf<() => string>();
});

test("状態の変化と境界", () => {
  const a = new Money(1, "円");
  const b = new Money(500, "円");
  expect(a.sum(b, b).format()).toBe("1,001円");
  expect(a.sum()).not.toBe(a);
  expect(() => a.sum(b, new Money(1, "$"))).toThrow("通貨が違います");
  expect(a.amount).toBe(1);
  expect(b.amount).toBe(500);
});
