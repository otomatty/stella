// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { compareText, compareReading } from "../src/q01-11-compare-text";
test("問11 compareText", () => {
  expect(compareText(3, 2)).toBe("a のほうが大きい");
  expect(compareText(1, 2)).toBe("b のほうが大きい");
  expect(compareText(2, 2)).toBe("同じ");
  expectTypeOf(compareText).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(compareText).returns.toEqualTypeOf<string>();
});

test("負の数と等しい場合", () => {
  expect(compareText(-2, -1)).toBe("b のほうが大きい");
  expect(compareText(0, 0)).toBe("同じ");
  expect(compareText(-1, -2)).toBe("a のほうが大きい");
});

test("compareReading の確認", () => {
  expect(compareReading(2.14, 2.11)).toBe("同じ");
  expect(compareReading(3.21, 3.28)).toBe("b のほうが大きい");
  expect(compareReading(-1, -2)).toBe("a のほうが大きい");
  expect(compareReading(NaN, 0)).toBe("判定不可");
  expect(compareReading(2, Infinity)).toBe("判定不可");
  expectTypeOf(compareReading).toEqualTypeOf<(a: number, b: number) => string>();
});
