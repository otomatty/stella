// このファイルは書き換えないでください
import source from "../src/q03-01-partial-options.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type PartialOptions } from "../src/q03-01-partial-options";
test("問1 PartialOptions", () => {
  expectTypeOf<PartialOptions>().toEqualTypeOf<{ size?: number; color?: string; bold?: boolean }>();
});

test("指定された型の作り方を確認する", () => {
  const tagsPartialOptions = typeOperators(source, "PartialOptions");
  expect(tagsPartialOptions, "PartialOptions").toContain("Partial");
});
