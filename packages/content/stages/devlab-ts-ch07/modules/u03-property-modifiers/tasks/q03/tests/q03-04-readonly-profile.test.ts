// このファイルは書き換えないでください
import source from "../src/q03-04-readonly-profile.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type ReadonlyProfile, type FinalProfile } from "../src/q03-04-readonly-profile";
test("問4 ReadonlyProfile", () => {
  expectTypeOf<ReadonlyProfile>().toEqualTypeOf<{
    readonly name: string;
    readonly email?: string;
    readonly age?: number;
  }>();
});

test("FinalProfile の型", () => {
  expectTypeOf<FinalProfile>().toEqualTypeOf<{
    readonly name: string;
    readonly email: string;
    readonly age: number;
  }>();
});

test("指定された型の作り方を確認する", () => {
  const tagsReadonlyProfile = typeOperators(source, "ReadonlyProfile");
  expect(tagsReadonlyProfile, "ReadonlyProfile").toContain("Readonly");
});
