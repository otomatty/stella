// このファイルは書き換えないでください
import source from "../src/q02-07-celsius-to-fahrenheit.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { celsiusToFahrenheit } from "../src/q02-07-celsius-to-fahrenheit";
test("問7 celsiusToFahrenheit", () => {
  expect(celsiusToFahrenheit(100)).toBe(212);
  expect(celsiusToFahrenheit(0)).toBe(32);
  expectTypeOf(celsiusToFahrenheit).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(celsiusToFahrenheit).returns.toEqualTypeOf<number>();
});

test("摂氏と華氏が一致する気温と小数", () => {
  expect(celsiusToFahrenheit(-40)).toBe(-40);
  expect(celsiusToFahrenheit(2.5)).toBe(36.5);
});

test("引数と戻り値を明示する", () => {
  for (const name of ["celsiusToFahrenheit"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeTruthy();
    expect(
      fn.params.every(
        (p) =>
          p.type === "Identifier" && p.typeAnnotation !== null && p.typeAnnotation !== undefined,
      ),
      name,
    ).toBe(true);
  }
});
