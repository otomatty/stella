// このファイルは書き換えないでください
import source from "../src/q01-06-circle-area.ts?raw";
import { functionKind } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { circleArea } from "../src/q01-06-circle-area";
test("問6 circleArea", () => {
  expect(circleArea(1)).toBeCloseTo(Math.PI);
  expect(circleArea(0)).toBe(0);
  expectTypeOf(circleArea).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(circleArea).returns.toEqualTypeOf<number>();
});

test("関数の書き方と引数・戻り値の注釈", () => {
  expect(functionKind(source, "circleArea").kind).toBe("FunctionDeclaration");
});
