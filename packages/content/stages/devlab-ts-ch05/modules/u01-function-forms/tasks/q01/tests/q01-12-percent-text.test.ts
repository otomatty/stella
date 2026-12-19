// このファイルは書き換えないでください
import source from "../src/q01-12-percent-text.ts?raw";
import { functionKind } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { percentText, progress } from "../src/q01-12-percent-text";
test("問12 percentText", () => {
  expect(percentText(0.5)).toBe("50%");
  expect(percentText(0.123)).toBe("12%");
  expectTypeOf(percentText).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(percentText).returns.toEqualTypeOf<string>();
});

test("progress の確認", () => {
  expect(progress(2, 3)).toBe("67%");
  expect(progress(10, 2)).toBe("100%");
  expect(progress(0, 0)).toBe("未設定");
  expect(progress(-1, 5)).toBe("0%");
  expectTypeOf(progress).toEqualTypeOf<(done: number, total: number) => string>();
});

test("関数の書き方と引数・戻り値の注釈", () => {
  expect(functionKind(source, "percentText").kind).toBe("FunctionExpression");
  expect(functionKind(source, "progress").kind).toBe("FunctionExpression");
});
