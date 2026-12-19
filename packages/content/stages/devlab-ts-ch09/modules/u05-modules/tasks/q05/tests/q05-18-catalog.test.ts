// このファイルは書き換えないでください
import source from "../src/q05-18-catalog.ts?raw";
import { bindings } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { catalog, budgetCatalog } from "../src/q05-18-catalog";
test("問18 catalog", () => {
  expect(catalog()).toBe("サンプル商店: りんご、みかん、ぶどう");
  expectTypeOf(catalog).parameters.toEqualTypeOf<[]>();
  expectTypeOf(catalog).returns.toEqualTypeOf<string>();
});

test("budgetCatalog の確認", () => {
  expectTypeOf(budgetCatalog).toEqualTypeOf<
    (max: number, hidden: ReadonlySet<string>) => { title: string; prices: Map<string, string> }
  >();
  const out = budgetCatalog(132, new Set());
  expect(out.title).toBe("サンプル商店（2件）");
  expect([...out.prices]).toStrictEqual([
    ["みかん", "88円"],
    ["りんご", "132円"],
  ]);
  expect(budgetCatalog(132, new Set(["みかん"])).prices.size).toBe(1);
  expect(budgetCatalog(0, new Set()).title).toBe("サンプル商店（0件）");
  expect(() => budgetCatalog(-1, new Set())).toThrow(RangeError);
  expect(catalog()).toBe("サンプル商店: りんご、みかん、ぶどう");
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of [
    "import SITE_NAME",
    "import products",
    "import priceWithTax",
    "import formatYen",
  ]) {
    expect(actual, key).toContain(key);
  }
});
