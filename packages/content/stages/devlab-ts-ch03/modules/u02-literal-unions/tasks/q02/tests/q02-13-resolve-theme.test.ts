// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { resolveTheme, type Theme, themeText } from "../src/q02-13-resolve-theme";
test("問13 resolveTheme", () => {
  expectTypeOf<Theme>().toEqualTypeOf<"light" | "dark" | "system">();
  expect(resolveTheme("system", true)).toBe("dark");
  expect(resolveTheme("system", false)).toBe("light");
  expect(resolveTheme("light", true)).toBe("light");
  expectTypeOf(resolveTheme).parameters.toEqualTypeOf<[Theme, boolean]>();
  expectTypeOf(resolveTheme).returns.toEqualTypeOf<"light" | "dark">();
});

test("themeText の確認", () => {
  expect(themeText(" System ", true)).toBe("ダーク");
  expect(themeText("LIGHT", true)).toBe("ライト");
  expect(themeText("dark", false)).toBe("ダーク");
  expect(themeText("auto", true)).toBe("設定エラー");
  expectTypeOf(themeText).toEqualTypeOf<
    (text: string, osDark: boolean) => "ライト" | "ダーク" | "設定エラー"
  >();
});
