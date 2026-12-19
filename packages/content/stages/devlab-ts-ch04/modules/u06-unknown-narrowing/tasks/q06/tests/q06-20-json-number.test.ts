// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { jsonNumber, readMetrics } from "../src/q06-20-json-number";
test("問20 jsonNumber", () => {
  expect(jsonNumber("42")).toBe(42);
  expect(jsonNumber('"42"')).toBeNull();
  expect(jsonNumber("{")).toBeNull();
  expectTypeOf(jsonNumber).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(jsonNumber).returns.toEqualTypeOf<number | null>();
});

test("readMetrics の確認", () => {
  expect(readMetrics(["0", "{", `{"value":3}`, "-2", "null"])).toStrictEqual({
    sum: 1,
    invalid: [1, 4],
  });
  expect(readMetrics([`"2"`, "[2]", `{"value":"3"}`, "1e999", "0"])).toStrictEqual({
    sum: 0,
    invalid: [0, 1, 2, 3],
  });
  expect(readMetrics([])).toStrictEqual({ sum: 0, invalid: [] });
  expect(readMetrics([`{"value":0}`, `{"value":-3}`])).toStrictEqual({ sum: -3, invalid: [] });
  expectTypeOf(readMetrics).toEqualTypeOf<
    (texts: readonly string[]) => { sum: number; invalid: number[] }
  >();
});
