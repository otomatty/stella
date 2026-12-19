// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { fahrenheitToCelsius, temperatureNotice } from "../src/q04-20-fahrenheit-to-celsius";
test("問20 fahrenheitToCelsius", () => {
  expect(fahrenheitToCelsius(98.6)).toBe(37);
  expect(fahrenheitToCelsius(212)).toBe(100);
  expect(fahrenheitToCelsius(50)).toBe(10);
  expectTypeOf(fahrenheitToCelsius).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(fahrenheitToCelsius).returns.toEqualTypeOf<number>();
});

test("小数の桁と零下の換算", () => {
  expect(fahrenheitToCelsius(100)).toBe(37.8);
  expect(fahrenheitToCelsius(0)).toBe(-17.8);
});

test("temperatureNotice の確認", () => {
  expect(temperatureNotice(100, 37.8)).toBe("37.8℃（注意）");
  expect(temperatureNotice(32, 1)).toBe("0.0℃（通常）");
  expect(temperatureNotice(NaN, 0)).toBe("測定不可");
  expect(temperatureNotice(0, Infinity)).toBe("測定不可");
  expectTypeOf(temperatureNotice).toEqualTypeOf<(f: number, limit: number) => string>();
});
