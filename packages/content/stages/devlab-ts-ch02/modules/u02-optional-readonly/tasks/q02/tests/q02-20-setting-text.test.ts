// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { settingText, applySetting } from "../src/q02-20-setting-text";
test("問20 settingText", () => {
  expect(settingText({ darkMode: true })).toBe("ダーク / 16px");
  expect(settingText({ darkMode: false, fontSize: 20 })).toBe("ライト / 20px");
  expectTypeOf(settingText).parameters.toEqualTypeOf<
    [{ readonly darkMode: boolean; fontSize?: number }]
  >();
  expectTypeOf(settingText).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(settingText({ darkMode: true, fontSize: 0 })).toBe("ダーク / 0px");
});

test("applySetting の確認", () => {
  expect(
    applySetting({ darkMode: true, fontSize: 22 }, { darkMode: false, fontSize: 0 }),
  ).toStrictEqual({ darkMode: false, fontSize: 8, label: "ライト / 8px" });
  expect(applySetting({ darkMode: true }, {})).toStrictEqual({
    darkMode: true,
    fontSize: 16,
    label: "ダーク / 16px",
  });
  expect(applySetting({ darkMode: false, fontSize: 18 }, { darkMode: true })).toStrictEqual({
    darkMode: true,
    fontSize: 18,
    label: "ダーク / 18px",
  });
  expect(applySetting({ darkMode: true }, { fontSize: 44 })).toStrictEqual({
    darkMode: true,
    fontSize: 32,
    label: "ダーク / 32px",
  });
  expectTypeOf(applySetting).toEqualTypeOf<
    (
      base: { readonly darkMode: boolean; fontSize?: number },
      update: { darkMode?: boolean; fontSize?: number },
    ) => { readonly darkMode: boolean; fontSize: number; label: string }
  >();
  const base = Object.freeze({ darkMode: true, fontSize: 16 });
  const patch = Object.freeze({ darkMode: false, fontSize: 12 });
  const changed = applySetting(base, patch);
  expect(changed.label).toBe("ライト / 12px");
  expect(changed).not.toBe(base);
});
