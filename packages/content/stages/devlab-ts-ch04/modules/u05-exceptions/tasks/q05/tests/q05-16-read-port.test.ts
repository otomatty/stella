// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { readPort, checkedPort } from "../src/q05-16-read-port";
test("問16 readPort", () => {
  expect(readPort('{"port":8080}')).toBe(8080);
  expect(() => readPort('{"port":"8080"}')).toThrow("port がありません");
  expect(() => readPort("{")).toThrow("port がありません");
  expectTypeOf(readPort).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(readPort).returns.toEqualTypeOf<number>();
});

test("checkedPort の確認", () => {
  expect(checkedPort(`{"port":1}`)).toBe(1);
  expect(checkedPort(`{"port":65535}`)).toBe(65535);
  expect(() => checkedPort(`{"port":0}`)).toThrow(RangeError);
  expect(() => checkedPort(`{"port":1.5}`)).toThrow(RangeError);
  expect(() => checkedPort(`{"port":"80"}`)).toThrow("port がありません");
  expect(() => checkedPort("{")).toThrow("port がありません");
  expectTypeOf(checkedPort).toEqualTypeOf<(json: string) => number>();
});
