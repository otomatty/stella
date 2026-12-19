// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { kindOf } from "../src/q06-04-kind-of";
test("問4 kindOf", () => {
  expect(kindOf([])).toBe("array");
  expect(kindOf("a")).toBe("string");
  expect(kindOf({})).toBe("object");

  expectTypeOf(kindOf).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(kindOf).returns.toEqualTypeOf<string>();
});

test("配列・null・通常のオブジェクトを区別する", () => {
  expect(kindOf(Object.freeze([]))).toBe("array");
  expect(kindOf(null)).toBe("null");
  expect(kindOf({})).toBe("object");
  expect(kindOf(undefined)).toBe("undefined");
});
