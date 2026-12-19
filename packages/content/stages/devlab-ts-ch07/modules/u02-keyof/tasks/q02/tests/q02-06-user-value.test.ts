// このファイルは書き換えないでください
import source from "../src/q02-06-user-value.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type UserValue } from "../src/q02-06-user-value";
test("問6 UserValue", () => {
  expectTypeOf<UserValue>().toEqualTypeOf<string | number>();
});

test("指定された型の作り方を確認する", () => {
  const tagsUserValue = typeOperators(source, "UserValue");
  expect(tagsUserValue, "UserValue").toContain("keyof");
});
