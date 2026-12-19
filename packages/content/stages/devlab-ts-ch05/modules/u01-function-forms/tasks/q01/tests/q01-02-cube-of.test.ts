// このファイルは書き換えないでください
import source from "../src/q01-02-cube-of.ts?raw";
import { functionKind } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { cubeOf } from "../src/q01-02-cube-of";
test("問2 cubeOf", () => {
  expect(cubeOf(3)).toBe(27);
  expect(cubeOf(-2)).toBe(-8);
  expectTypeOf(cubeOf).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(cubeOf).returns.toEqualTypeOf<number>();
});

test("関数の書き方と引数・戻り値の注釈", () => {
  expect(functionKind(source, "cubeOf").kind).toBe("FunctionDeclaration");
});
