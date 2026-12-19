// このファイルは書き換えないでください
import source from "../src/q03-02-max-members.ts?raw";
import { inferredConstant } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { MAX_MEMBERS } from "../src/q03-02-max-members";
test("問2 MAX_MEMBERS", () => {
  expect(MAX_MEMBERS).toBe(50);
  expectTypeOf<typeof MAX_MEMBERS>().toEqualTypeOf<50>();
});

test("型注釈なしの const から型を推論する", () => {
  expect(inferredConstant(source, "MAX_MEMBERS")).toBe(true);
});
