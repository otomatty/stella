// このファイルは書き換えないでください
import source from "../src/q07-01-days.ts?raw";
import { constLiteral } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { DAYS } from "../src/q07-01-days";
test("問1 DAYS", () => {
  expect(DAYS).toEqual(["月", "火", "水"]);
  expectTypeOf<typeof DAYS>().toEqualTypeOf<readonly ["月", "火", "水"]>();
});

test("指定の定数を as const で宣言する", () => {
  expect(constLiteral(source, "DAYS")).toBe(true);
});
