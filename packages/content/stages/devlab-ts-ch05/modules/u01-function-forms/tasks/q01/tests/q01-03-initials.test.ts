// このファイルは書き換えないでください
import source from "../src/q01-03-initials.ts?raw";
import { functionKind } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { initials } from "../src/q01-03-initials";
test("問3 initials", () => {
  expect(initials("Taro", "Yamada")).toBe("T.Y.");
  expectTypeOf(initials).parameters.toEqualTypeOf<[string, string]>();
  expectTypeOf(initials).returns.toEqualTypeOf<string>();
});

test("関数の書き方と引数・戻り値の注釈", () => {
  expect(functionKind(source, "initials").kind).toBe("FunctionDeclaration");
});
