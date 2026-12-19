// このファイルは書き換えないでください
import source from "../src/q02-19-tank.ts?raw";
import { concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { Tank } from "../src/q02-19-tank";

test("問19 Tank", () => {
  const t = new Tank(50);
  expect(t.refill(30)).toBe(30);
  expect(t.refill(30)).toBe(50);
  void (() => {
    // @ts-expect-error capacity は読み取り専用
    t.capacity = 100;
  });
  // @ts-expect-error 量は private
  expectTypeOf<Tank>().toHaveProperty("amount");
});

test("状態の変化と境界", () => {
  const a = new Tank(9);
  const b = new Tank(5);
  a.refill(6);
  b.refill(1);
  expect(a.transfer(a, 1)).toBe(0);
  expect(a.transfer(b, 2)).toBe(2);
  expect(a.transfer(b, 9)).toBe(2);
  expect(a.refill(0)).toBe(2);
  expect(b.refill(0)).toBe(5);
  expect(a.transfer(b, 2)).toBe(0);
  expect(b.transfer(a, 9)).toBe(5);
  expect(a.refill(0)).toBe(7);
});

test("アクセス修飾子で内部の値を守る", () => {
  expect(concrete(source, "Tank").privateFields).toBeGreaterThanOrEqual(1);
});
