// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { hasOwnKey, presentSettings, SETTINGS } from "../src/q02-17-has-own-key";
test("問17 hasOwnKey", () => {
  expect(hasOwnKey({ a: 1 }, "a")).toBe(true);
  expect(hasOwnKey({ a: 1 }, "b")).toBe(false);
  expectTypeOf(hasOwnKey).parameters.toEqualTypeOf<[object, string]>();
  expectTypeOf(hasOwnKey).returns.toEqualTypeOf<boolean>();
});

test("presentSettings の確認", () => {
  expect(
    presentSettings({ beta: false, theme: undefined }, ["theme", "fontSize", "beta", "theme"]),
  ).toStrictEqual(["theme", "beta"]);
  expect(presentSettings({}, ["beta"])).toStrictEqual([]);
  expectTypeOf(presentSettings).toEqualTypeOf<
    (obj: object, keys: readonly (keyof typeof SETTINGS)[]) => (keyof typeof SETTINGS)[]
  >();
  expect(hasOwnKey({}, "toString")).toBe(false);
  expect(hasOwnKey({ a: undefined }, "a")).toBe(true);
  expect(hasOwnKey(Object.defineProperty({}, "x", { value: 0 }), "x")).toBe(true);
});
