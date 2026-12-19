// このファイルは書き換えないでください
import source from "../src/q07-02-origin.ts?raw";
import { constLiteral } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { ORIGIN } from "../src/q07-02-origin";
test("問2 ORIGIN", () => {
  expect(ORIGIN).toEqual({ x: 0, y: 0 });
  expectTypeOf<typeof ORIGIN>().toEqualTypeOf<{ readonly x: 0; readonly y: 0 }>();
});

test("指定の定数を as const で宣言する", () => {
  expect(constLiteral(source, "ORIGIN")).toBe(true);
});
