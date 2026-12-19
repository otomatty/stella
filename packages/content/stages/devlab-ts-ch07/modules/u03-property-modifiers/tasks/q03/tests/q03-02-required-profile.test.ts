// このファイルは書き換えないでください
import source from "../src/q03-02-required-profile.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type RequiredProfile } from "../src/q03-02-required-profile";
test("問2 RequiredProfile", () => {
  expectTypeOf<RequiredProfile>().toEqualTypeOf<{ name: string; email: string; age: number }>();
});

test("指定された型の作り方を確認する", () => {
  const tagsRequiredProfile = typeOperators(source, "RequiredProfile");
  expect(tagsRequiredProfile, "RequiredProfile").toContain("Required");
});
