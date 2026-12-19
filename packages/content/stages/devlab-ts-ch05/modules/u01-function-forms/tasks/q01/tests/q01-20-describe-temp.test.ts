// このファイルは書き換えないでください
import source from "../src/q01-20-describe-temp.ts?raw";
import { functionKind } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { describeTemp, fromFahrenheit, weather } from "../src/q01-20-describe-temp";
test("問20 describeTemp", () => {
  expect(describeTemp(30)).toBe("夏日");
  expect(describeTemp(20)).toBe("普通");
  expectTypeOf(describeTemp).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(describeTemp).returns.toEqualTypeOf<"夏日" | "普通">();
});

test("fromFahrenheit の確認", () => {
  expect(fromFahrenheit(100)).toBe(37.8);
  expect(fromFahrenheit(32)).toBe(0);
  expectTypeOf(fromFahrenheit).toEqualTypeOf<(f: number) => number>();
});

test("weather の確認", () => {
  expect(weather({ unit: "F", value: 77 })).toBe("25.0℃（夏日）");
  expect(weather({ unit: "C", value: 24.9 })).toBe("24.9℃（普通）");
  expect(weather({ unit: "F", value: 100 })).toBe("37.8℃（夏日）");
  expectTypeOf(weather).toEqualTypeOf<(reading: { unit: "C" | "F"; value: number }) => string>();
});

test("関数の書き方と引数・戻り値の注釈", () => {
  expect(functionKind(source, "describeTemp").kind).toBe("ArrowFunctionExpression");
  expect(functionKind(source, "fromFahrenheit").kind).toBe("FunctionDeclaration");
  expect(functionKind(source, "weather").kind).toBe("FunctionExpression");
  expect(functionKind(source, "describeTemp").block).toBe(true);
});
