// このファイルは書き換えないでください
import source from "../src/q02-09-setting-value.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { settingValue } from "../src/q02-09-setting-value";
test("問9 settingValue", () => {
  expect(settingValue("fontSize")).toBe(14);
  expect(settingValue("beta")).toBe(false);
  expectTypeOf(settingValue).parameters.toEqualTypeOf<["theme" | "fontSize" | "beta"]>();
  expectTypeOf(settingValue).returns.toEqualTypeOf<string | number | boolean>();
});

test("境界と組み合わせ", () => {
  expect(settingValue("theme")).toBe("light");
});

test("指定された型の作り方を確認する", () => {
  const tagssettingValue = typeOperators(source, "settingValue");
  expect(tagssettingValue, "settingValue").toContain("keyof");
  expect(tagssettingValue, "settingValue").toContain("typeof SETTINGS");
});
