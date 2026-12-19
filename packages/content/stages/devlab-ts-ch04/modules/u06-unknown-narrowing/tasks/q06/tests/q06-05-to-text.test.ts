// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { toText } from "../src/q06-05-to-text";
test("問5 toText", () => {
  expect(toText("a")).toBe("a");
  expect(toText(1.5)).toBe("1.5");
  expect(toText(true)).toBe("true");
  expect(toText(null)).toBe("null");

  expect(toText({ a: 1 })).toBe("[object]");
  expectTypeOf(toText).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(toText).returns.toEqualTypeOf<string>();
});

test("真偽値・空文字・オブジェクトの違い", () => {
  expect(toText(false)).toBe("false");
  expect(toText("")).toBe("");
  expect(toText([])).toBe("[object]");
  expect(toText(undefined)).toBe("undefined");
});
