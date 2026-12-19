// このファイルは書き換えないでください
import source from "../src/q01-09-version.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type Version, isVersion } from "../src/q01-09-version";
test("問9 Version", () => {
  expectTypeOf<Version>().toEqualTypeOf<"1.2.3">();
});

test("isVersion の確認", () => {
  expect(isVersion("1.2.3")).toBe(true);
  expect(isVersion("1.2.30")).toBe(false);
  expect(isVersion("")).toBe(false);
  expectTypeOf(isVersion).toEqualTypeOf<(text: string) => text is Version>();
});

test("指定された型の作り方を確認する", () => {
  const tagsVersion = typeOperators(source, "Version");
  expect(tagsVersion, "Version").toContain("typeof VERSION");
});
