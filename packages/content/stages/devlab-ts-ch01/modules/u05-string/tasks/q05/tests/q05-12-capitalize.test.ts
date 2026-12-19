// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { capitalize } from "../src/q05-12-capitalize";
test("問12 capitalize", () => {
  expect(capitalize("hello")).toBe("Hello");
  expect(capitalize("a")).toBe("A");

  expectTypeOf(capitalize).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(capitalize).returns.toEqualTypeOf<string>();
});

test("先頭以外は元の大小を残す", () => {
  expect(capitalize("aBC")).toBe("ABC");
  expect(capitalize("1a")).toBe("1a");
  expect(capitalize("")).toBe("");
});
