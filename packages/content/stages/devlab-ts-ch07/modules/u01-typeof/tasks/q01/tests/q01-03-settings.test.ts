// このファイルは書き換えないでください
import source from "../src/q01-03-settings.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type Settings } from "../src/q01-03-settings";
test("問3 Settings", () => {
  expectTypeOf<Settings>().toEqualTypeOf<{
    theme: string;
    fontSize: number;
    notifications: { email: boolean; push: boolean };
  }>();
});

test("指定された型の作り方を確認する", () => {
  const tagsSettings = typeOperators(source, "Settings");
  expect(tagsSettings, "Settings").toContain("typeof SETTINGS");
});
