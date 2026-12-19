// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { colorOf } from "../src/q02-05-color-of";
test("問5 colorOf", () => {
  expect(colorOf({ color: "red" })).toBe("red");
  expect(colorOf({})).toBe("black");
  expectTypeOf(colorOf).parameters.toEqualTypeOf<[{ color?: string }]>();
  expectTypeOf(colorOf).returns.toEqualTypeOf<string>();
});

test("空文字でも指定を優先する", () => {
  expect(colorOf({ color: "" })).toBe("");
  expect(colorOf({ color: "gray" })).toBe("gray");
});
