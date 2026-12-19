// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { errorName, diagnose } from "../src/q05-11-error-name";
test("問11 errorName", () => {
  expect(errorName(new Error("x"))).toBe("Error");
  expect(errorName(new RangeError("x"))).toBe("RangeError");
  expect(errorName("x")).toBe("Unknown");
  expectTypeOf(errorName).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(errorName).returns.toEqualTypeOf<string>();
});

test("diagnose の確認", () => {
  expect(diagnose(new RangeError("範囲"))).toBe("RangeError: 範囲");
  expect(diagnose(null)).toBe("Unknown: null");
  expect(diagnose(0)).toBe("Unknown: 0");
  expectTypeOf(diagnose).toEqualTypeOf<(error: unknown) => string>();
});
