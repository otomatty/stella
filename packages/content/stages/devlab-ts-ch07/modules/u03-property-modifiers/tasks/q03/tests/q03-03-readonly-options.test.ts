// このファイルは書き換えないでください
import source from "../src/q03-03-readonly-options.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type ReadonlyOptions } from "../src/q03-03-readonly-options";
test("問3 ReadonlyOptions", () => {
  expectTypeOf<ReadonlyOptions>().toEqualTypeOf<{
    readonly size: number;
    readonly color: string;
    readonly bold: boolean;
  }>();
});

test("指定された型の作り方を確認する", () => {
  const tagsReadonlyOptions = typeOperators(source, "ReadonlyOptions");
  expect(tagsReadonlyOptions, "ReadonlyOptions").toContain("Readonly");
});
