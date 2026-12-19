// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { measureText, distanceText } from "../src/q01-14-measure-text";
test("問14 measureText", () => {
  expect(measureText({ value: 25, unit: "℃" })).toBe("25℃");
  expect(measureText({ value: 1.5, unit: "kg" })).toBe("1.5kg");
  expectTypeOf(measureText).parameters.toEqualTypeOf<[{ value: number; unit: string }]>();
  expectTypeOf(measureText).returns.toEqualTypeOf<string>();
});

test("distanceText の確認", () => {
  expect(distanceText(1250)).toBe("1.3km");
  expect(distanceText(999)).toBe("999m");
  expect(distanceText(1000)).toBe("1km");
  expect(distanceText(12.54)).toBe("12.5m");
  expectTypeOf(distanceText).toEqualTypeOf<(meters: number) => string>();
});
