// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { parseDuration } from "../src/q04-15-parse-duration";
test("問15 parseDuration", () => {
  expect(parseDuration("3分", 5)).toBe(185);
  expect(parseDuration("0", 59)).toBe(59);
  expect(() => parseDuration("分", 0)).toThrow(Error);
  expect(() => parseDuration("-1", 12)).toThrow(Error);
  expect(() => parseDuration("2", 60)).toThrow(Error);
  expect(() => parseDuration("0", -1)).toThrow(Error);
  expectTypeOf(parseDuration).toEqualTypeOf<(minutes: string, seconds: number) => number>();
});
