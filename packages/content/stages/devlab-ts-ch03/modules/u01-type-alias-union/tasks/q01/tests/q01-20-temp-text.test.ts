// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { tempText, type Temperature, temperatureRange } from "../src/q01-20-temp-text";
test("問20 tempText", () => {
  expectTypeOf<Temperature>().toEqualTypeOf<number | "不明">();
  expect(tempText(25)).toBe("25℃");
  expect(tempText("不明")).toBe("不明");
  expectTypeOf(tempText).parameters.toEqualTypeOf<[Temperature]>();
  expectTypeOf(tempText).returns.toEqualTypeOf<string>();
});

test("temperatureRange の確認", () => {
  expect(temperatureRange([-1, 0, "不明", 5])).toStrictEqual({
    count: 3,
    mean: "1.3℃",
    range: [-1, 5],
  });
  expect(temperatureRange(["不明", 0])).toStrictEqual({ count: 1, mean: "0℃", range: [0, 0] });
  expect(temperatureRange(["不明"])).toStrictEqual({ count: 0, mean: "不明", range: "不明" });
  expect(temperatureRange([])).toStrictEqual({ count: 0, mean: "不明", range: "不明" });
  expectTypeOf(temperatureRange).toEqualTypeOf<
    (values: readonly Temperature[]) => {
      count: number;
      mean: string;
      range: [number, number] | "不明";
    }
  >();
});
