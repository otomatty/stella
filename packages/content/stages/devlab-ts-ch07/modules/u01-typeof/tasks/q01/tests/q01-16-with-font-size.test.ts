// このファイルは書き換えないでください
import source from "../src/q01-16-with-font-size.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { withFontSize, SETTINGS, changeSettings } from "../src/q01-16-with-font-size";
test("問16 withFontSize", () => {
  expect(withFontSize(SETTINGS, 18)).toEqual({ ...SETTINGS, fontSize: 18 });
  expect(SETTINGS.fontSize).toBe(14);
  expectTypeOf(withFontSize).parameters.toEqualTypeOf<
    [{ theme: string; fontSize: number; notifications: { email: boolean; push: boolean } }, number]
  >();
  expectTypeOf(withFontSize).returns.toEqualTypeOf<{
    theme: string;
    fontSize: number;
    notifications: { email: boolean; push: boolean };
  }>();
});

test("changeSettings の確認", () => {
  expect(() => changeSettings(SETTINGS, 7, {})).toThrow(Error);
  expect(() => changeSettings(SETTINGS, 48.1, {})).toThrow(Error);
  expect(() => changeSettings(SETTINGS, 8.5, {})).toThrow(Error);
  expectTypeOf(changeSettings).toEqualTypeOf<
    (
      settings: typeof SETTINGS,
      size: number,
      patch: { email?: boolean; push?: boolean },
    ) => typeof SETTINGS
  >();
  const result = changeSettings(SETTINGS, 48, { email: false });
  expect(result).toStrictEqual({
    theme: "light",
    fontSize: 48,
    notifications: { email: false, push: false },
  });
  expect(result.notifications).not.toBe(SETTINGS.notifications);
  expect(changeSettings(SETTINGS, 8, { push: true }).notifications).toStrictEqual({
    email: true,
    push: true,
  });
  expect(SETTINGS.fontSize).toBe(14);
});

test("指定された型の作り方を確認する", () => {
  const tagswithFontSize = typeOperators(source, "withFontSize");
  expect(tagswithFontSize, "withFontSize").toContain("typeof SETTINGS");
});
