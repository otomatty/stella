// このファイルは書き換えないでください
import source from "../src/q02-02-product-key.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type ProductKey } from "../src/q02-02-product-key";
test("問2 ProductKey", () => {
  expectTypeOf<ProductKey>().toEqualTypeOf<"code" | "price" | "stock">();
});

test("指定された型の作り方を確認する", () => {
  const tagsProductKey = typeOperators(source, "ProductKey");
  expect(tagsProductKey, "ProductKey").toContain("keyof");
});
