// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { toCelsius, type Reading, temperatureAlerts } from "../src/q04-20-to-celsius";
test("問20 toCelsius", () => {
  expectTypeOf<Reading>().toEqualTypeOf<
    { unit: "C"; value: number } | { unit: "F"; value: number }
  >();
  expect(toCelsius({ unit: "F", value: 212 })).toBe(100);
  expect(toCelsius({ unit: "F", value: 98.6 })).toBe(37);
  expect(toCelsius({ unit: "C", value: 25 })).toBe(25);
  expectTypeOf(toCelsius).parameters.toEqualTypeOf<[Reading]>();
  expectTypeOf(toCelsius).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(toCelsius({ unit: "F", value: 100 })).toBe(37.8);
  expect(toCelsius({ unit: "C", value: 24.56 })).toBe(24.6);
  expect(toCelsius({ unit: "F", value: 0 })).toBe(-17.8);
});

test("temperatureAlerts の確認", () => {
  expect(
    temperatureAlerts(
      [null, { unit: "F", value: 100 }, { unit: "C", value: 37.76 }, { unit: "C", value: 37.7 }],
      37.8,
    ),
  ).toStrictEqual({ count: 3, max: 37.8, alerts: [1, 2] });
  expect(
    temperatureAlerts(
      [
        { unit: "F", value: 0 },
        { unit: "C", value: -20 },
      ],
      0,
    ),
  ).toStrictEqual({ count: 2, max: -17.8, alerts: [] });
  expect(temperatureAlerts([null, null], 2)).toStrictEqual({ count: 0, max: null, alerts: [] });
  expect(temperatureAlerts([], 0)).toStrictEqual({ count: 0, max: null, alerts: [] });
  expectTypeOf(temperatureAlerts).toEqualTypeOf<
    (
      history: readonly (Reading | null)[],
      threshold: number,
    ) => { count: number; max: number | null; alerts: number[] }
  >();
});
