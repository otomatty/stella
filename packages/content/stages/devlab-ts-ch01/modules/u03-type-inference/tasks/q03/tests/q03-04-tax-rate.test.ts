// このファイルは書き換えないでください
import source from "../src/q03-04-tax-rate.ts?raw";
import { inferredConstant } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { TAX_RATE } from "../src/q03-04-tax-rate";
test("問4 TAX_RATE", () => {
  expect(TAX_RATE).toBe(0.1);
  expectTypeOf<typeof TAX_RATE>().toEqualTypeOf<0.1>();
});

test("型注釈なしの const から型を推論する", () => {
  expect(inferredConstant(source, "TAX_RATE")).toBe(true);
});
