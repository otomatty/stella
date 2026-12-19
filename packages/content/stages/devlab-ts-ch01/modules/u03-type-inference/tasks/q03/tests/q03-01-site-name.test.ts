// このファイルは書き換えないでください
import source from "../src/q03-01-site-name.ts?raw";
import { inferredConstant } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { SITE_NAME } from "../src/q03-01-site-name";
test("問1 SITE_NAME", () => {
  expect(SITE_NAME).toBe("Agora");
  expectTypeOf<typeof SITE_NAME>().toEqualTypeOf<"Agora">();
});

test("型注釈なしの const から型を推論する", () => {
  expect(inferredConstant(source, "SITE_NAME")).toBe(true);
});
