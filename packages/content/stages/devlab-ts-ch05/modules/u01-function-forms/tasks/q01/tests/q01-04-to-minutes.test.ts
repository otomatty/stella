// このファイルは書き換えないでください
import source from "../src/q01-04-to-minutes.ts?raw";
import { functionKind } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { toMinutes } from "../src/q01-04-to-minutes";
test("問4 toMinutes", () => {
  expect(toMinutes(9, 30)).toBe(570);
  expect(toMinutes(0, 0)).toBe(0);
  expectTypeOf(toMinutes).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(toMinutes).returns.toEqualTypeOf<number>();
});

test("関数の書き方と引数・戻り値の注釈", () => {
  expect(functionKind(source, "toMinutes").kind).toBe("FunctionDeclaration");
});
