// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { portOf, jsonPort } from "../src/q06-18-port-of";
test("問18 portOf", () => {
  expect(portOf({ port: 8080 })).toBe(8080);
  expect(portOf({ port: "8080" })).toBe(3000);
  expect(portOf(null)).toBe(3000);
  expectTypeOf(portOf).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(portOf).returns.toEqualTypeOf<number>();
});

test("jsonPort の確認", () => {
  expect(jsonPort(`{"port":65535}`)).toBe(65535);
  expect(jsonPort(`{"port":"80"}`)).toBe(3000);
  expect(jsonPort("{")).toBe(null);
  expect(jsonPort(`{"port":0}`)).toBe(null);
  expect(jsonPort(`{"port":80.2}`)).toBe(null);
  expect(jsonPort("null")).toBe(3000);
  expectTypeOf(jsonPort).toEqualTypeOf<(text: string) => number | null>();
});
