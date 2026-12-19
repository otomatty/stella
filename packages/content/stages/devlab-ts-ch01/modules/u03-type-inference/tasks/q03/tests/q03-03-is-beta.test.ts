// このファイルは書き換えないでください
import source from "../src/q03-03-is-beta.ts?raw";
import { inferredConstant } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { IS_BETA } from "../src/q03-03-is-beta";
test("問3 IS_BETA", () => {
  expect(IS_BETA).toBe(true);
  expectTypeOf<typeof IS_BETA>().toEqualTypeOf<true>();
});

test("型注釈なしの const から型を推論する", () => {
  expect(inferredConstant(source, "IS_BETA")).toBe(true);
});
