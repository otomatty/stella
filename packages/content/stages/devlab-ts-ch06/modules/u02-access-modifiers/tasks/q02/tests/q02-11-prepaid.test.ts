// このファイルは書き換えないでください
import source from "../src/q02-11-prepaid.ts?raw";
import { concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { Prepaid } from "../src/q02-11-prepaid";

test("問11 Prepaid", () => {
  const p = new Prepaid(1000);
  p.pay(300);
  expect(p.getBalance()).toBe(700);
  expect(() => {
    p.pay(800);
  }).toThrow("残高が足りません");
  // @ts-expect-error 残高は private
  expectTypeOf<Prepaid>().toHaveProperty("balance");
  expectTypeOf<Prepaid["pay"]>().toEqualTypeOf<(n: number) => void>();
});

test("状態の変化と境界", () => {
  const p = new Prepaid(100);
  p.pay(10);
  expect(p.payAll(45, 46)).toBe(false);
  expect(p.getBalance()).toBe(90);
  expect(p.payAll(45, 45)).toBe(true);
  expect(p.getBalance()).toBe(0);
  expect(p.payAll()).toBe(true);
});

test("アクセス修飾子で内部の値を守る", () => {
  expect(concrete(source, "Prepaid").privateFields).toBeGreaterThanOrEqual(1);
});
