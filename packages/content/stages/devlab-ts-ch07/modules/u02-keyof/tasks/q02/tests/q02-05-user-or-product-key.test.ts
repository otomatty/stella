// このファイルは書き換えないでください
import source from "../src/q02-05-user-or-product-key.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type UserOrProductKey } from "../src/q02-05-user-or-product-key";
test("問5 UserOrProductKey", () => {
  expectTypeOf<UserOrProductKey>().toEqualTypeOf<
    "id" | "name" | "email" | "age" | "code" | "price" | "stock"
  >();
});

test("指定された型の作り方を確認する", () => {
  const tagsUserOrProductKey = typeOperators(source, "UserOrProductKey");
  expect(tagsUserOrProductKey, "UserOrProductKey").toContain("keyof");
});
