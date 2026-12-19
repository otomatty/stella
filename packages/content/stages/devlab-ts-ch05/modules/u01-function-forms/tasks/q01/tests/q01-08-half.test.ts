// このファイルは書き換えないでください
import source from "../src/q01-08-half.ts?raw";
import { functionKind } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { half, splitBill } from "../src/q01-08-half";
test("問8 half", () => {
  expect(half(9)).toBe(4.5);
  expectTypeOf(half).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(half).returns.toEqualTypeOf<number>();
});

test("端数のある代金と偶数・0円の代金を分ける", () => {
  expect(splitBill(9)).toStrictEqual([5, 4]);
  expect(splitBill(6)).toStrictEqual([3, 3]);
  expect(splitBill(0)).toStrictEqual([0, 0]);
  expectTypeOf(splitBill).toEqualTypeOf<(total: number) => [number, number]>();
});

test("関数の書き方と引数・戻り値の注釈", () => {
  expect(functionKind(source, "half").kind).toBe("FunctionExpression");
  expect(functionKind(source, "splitBill").kind).toBe("FunctionExpression");
});
