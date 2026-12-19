// このファイルは書き換えないでください
import source from "../src/q01-09-negate.ts?raw";
import { functionKind } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { negate, cancelEntry } from "../src/q01-09-negate";
test("問9 negate", () => {
  expect(negate(3)).toBe(-3);
  expect(negate(-2)).toBe(2);
  expectTypeOf(negate).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(negate).returns.toEqualTypeOf<number>();
});

test("入金・出金・0円を取り消す", () => {
  expect(cancelEntry(250, -100)).toBe(350);
  expect(cancelEntry(100, 20)).toBe(80);
  expect(cancelEntry(45, 0)).toBe(45);
  expectTypeOf(cancelEntry).toEqualTypeOf<(balance: number, change: number) => number>();
});

test("関数の書き方と引数・戻り値の注釈", () => {
  expect(functionKind(source, "negate").kind).toBe("FunctionExpression");
  expect(functionKind(source, "cancelEntry").kind).toBe("FunctionExpression");
});
