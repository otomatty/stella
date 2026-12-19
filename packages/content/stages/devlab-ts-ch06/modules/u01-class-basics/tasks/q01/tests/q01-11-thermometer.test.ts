// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { Thermometer } from "../src/q01-11-thermometer";

test("問11 Thermometer", () => {
  expect(new Thermometer(100).toFahrenheit()).toBe(212);
  expectTypeOf(Thermometer).constructorParameters.toEqualTypeOf<[celsius: number]>();
  expectTypeOf<Thermometer["toFahrenheit"]>().toEqualTypeOf<() => number>();
});

test("状態の変化と境界", () => {
  const t = new Thermometer(0);
  expect(t.label()).toBe("0℃");
  expect(t.label("F")).toBe("32℉");
  expect(new Thermometer(-40).label("C")).toBe("-40℃");
});
