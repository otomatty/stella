// このファイルは書き換えないでください
import source from "../src/q02-08-thermostat.ts?raw";
import { concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { Thermostat } from "../src/q02-08-thermostat";

test("問8 Thermostat", () => {
  const t = new Thermostat();
  expect(t.getTarget()).toBe(20);
  t.setTarget(25);
  expect(t.getTarget()).toBe(25);
  expect(() => {
    t.setTarget(31);
  }).toThrow("10〜30度にしてください");
  // @ts-expect-error 設定温度は private
  expectTypeOf<Thermostat>().toHaveProperty("target");
  expectTypeOf<Thermostat["setTarget"]>().toEqualTypeOf<(n: number) => void>();
});

test("境界と組み合わせ", () => {
  const t = new Thermostat();
  t.setTarget(10);
  expect(() => {
    t.setTarget(9);
  }).toThrow("10〜30度にしてください");
  expect(t.getTarget()).toBe(10);
  t.setTarget(30);
  expect(t.getTarget()).toBe(30);
});

test("アクセス修飾子で内部の値を守る", () => {
  expect(concrete(source, "Thermostat").privateFields).toBeGreaterThanOrEqual(1);
});
