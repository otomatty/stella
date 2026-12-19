// このファイルは書き換えないでください
import source from "../src/q07-06-theme.ts?raw";
import { constLiteral } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { THEME, themeStyle } from "../src/q07-06-theme";
test("問6 THEME", () => {
  expect(THEME).toEqual({ primary: "#0066ff", radius: 4 });
  expectTypeOf<typeof THEME>().toEqualTypeOf<{ readonly primary: "#0066ff"; readonly radius: 4 }>();
});

test("themeStyle の確認", () => {
  expect(themeStyle({})).toBe("#0066ff / 4px");
  expect(themeStyle({ radius: 0 })).toBe("#0066ff / 0px");
  expect(themeStyle({ radius: 7 })).toBe("#0066ff / 7px");
  expectTypeOf(themeStyle).toEqualTypeOf<(options: { radius?: number }) => string>();
});

test("指定の定数を as const で宣言する", () => {
  expect(constLiteral(source, "THEME")).toBe(true);
});
