// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isNum, isUsableNumber } from "../src/q09-02-is-num";
test("問2 型を判定してから値を検査する", () => {
  expectTypeOf(isNum).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(isNum).guards.toEqualTypeOf<number>();
  expectTypeOf(isUsableNumber).toEqualTypeOf<(value: unknown) => boolean>();
  expect(isNum(NaN)).toBe(true);
  expect(isNum("1")).toBe(false);
  expect(isNum(0)).toBe(true);
  expect(isNum(Infinity)).toBe(true);
  expect(isUsableNumber(NaN)).toBe(false);
  expect(isUsableNumber(0)).toBe(true);
  expect(isUsableNumber(-2)).toBe(true);
  expect(isUsableNumber(Infinity)).toBe(true);
  expect(isUsableNumber("1")).toBe(false);
});
test("値の条件が偽でも number は残る", () => {
  const rejected = (value: string | number) => {
    if (isUsableNumber(value)) {
      return "対象";
    }
    expectTypeOf(value).toEqualTypeOf<string | number>();
    return typeof value;
  };
  expect(rejected(NaN)).toBe("number");
  expect(rejected("2")).toBe("string");
});
