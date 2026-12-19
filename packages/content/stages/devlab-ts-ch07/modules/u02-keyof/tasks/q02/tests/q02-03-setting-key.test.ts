// このファイルは書き換えないでください
import source from "../src/q02-03-setting-key.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type SettingKey } from "../src/q02-03-setting-key";
test("問3 SettingKey", () => {
  expectTypeOf<SettingKey>().toEqualTypeOf<"theme" | "fontSize" | "beta">();
});

test("指定された型の作り方を確認する", () => {
  const tagsSettingKey = typeOperators(source, "SettingKey");
  expect(tagsSettingKey, "SettingKey").toContain("keyof");
  expect(tagsSettingKey, "SettingKey").toContain("typeof SETTINGS");
});
