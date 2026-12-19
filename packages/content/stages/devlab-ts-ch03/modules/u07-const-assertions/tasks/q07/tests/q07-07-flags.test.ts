// このファイルは書き換えないでください
import source from "../src/q07-07-flags.ts?raw";
import { constLiteral } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { FLAGS, enabled } from "../src/q07-07-flags";
test("問7 FLAGS", () => {
  expect(FLAGS).toEqual({ beta: true, debug: false });
  expectTypeOf<typeof FLAGS>().toEqualTypeOf<{ readonly beta: true; readonly debug: false }>();
});

test("enabled の確認", () => {
  expect(enabled("beta", undefined)).toBe(true);
  expect(enabled("debug", undefined)).toBe(false);
  expect(enabled("beta", false)).toBe(false);
  expect(enabled("debug", true)).toBe(true);
  expectTypeOf(enabled).toEqualTypeOf<
    (key: "beta" | "debug", override: boolean | undefined) => boolean
  >();
});

test("指定の定数を as const で宣言する", () => {
  expect(constLiteral(source, "FLAGS")).toBe(true);
});
