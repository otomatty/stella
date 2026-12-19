// このファイルは書き換えないでください
import source from "../src/q01-05-is-all-upper.ts?raw";
import { functionKind } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { isAllUpper } from "../src/q01-05-is-all-upper";
test("問5 isAllUpper", () => {
  expect(isAllUpper("ABC")).toBe(true);
  expect(isAllUpper("AbC")).toBe(false);
  expect(isAllUpper("123")).toBe(false);
  expectTypeOf(isAllUpper).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(isAllUpper).returns.toEqualTypeOf<boolean>();
});

test("境界と組み合わせ", () => {
  expect(isAllUpper("AA1")).toBe(true);
  expect(isAllUpper("")).toBe(false);
});

test("関数の書き方と引数・戻り値の注釈", () => {
  expect(functionKind(source, "isAllUpper").kind).toBe("FunctionDeclaration");
});
