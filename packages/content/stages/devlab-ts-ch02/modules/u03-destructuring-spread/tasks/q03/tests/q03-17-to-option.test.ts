// このファイルは書き換えないでください
import source from "../src/q03-17-to-option.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { toOption, type Item, purchaseOption } from "../src/q03-17-to-option";
test("問17 toOption", () => {
  expect(toOption({ id: 1, name: "りんご", price: 150, stock: 12 })).toEqual({
    value: 1,
    label: "りんご",
  });
  expectTypeOf(toOption).parameters.toEqualTypeOf<[Item]>();
  expectTypeOf(toOption).returns.toEqualTypeOf<{ value: number; label: string }>();
});

test("purchaseOption の確認", () => {
  expect(purchaseOption({ id: 4, name: "梨", price: 20, stock: 0 }, {})).toStrictEqual({
    value: 4,
    label: "梨（売切）",
    disabled: true,
  });
  expect(
    purchaseOption({ id: 0, name: "梨", price: 20, stock: 2 }, { label: "果物" }),
  ).toStrictEqual({ value: 0, label: "果物（残り2）", disabled: false });
  expect(purchaseOption({ id: 1, name: "紙", price: 1, stock: 1 }, { label: "" })).toStrictEqual({
    value: 1,
    label: "（残り1）",
    disabled: false,
  });
  expectTypeOf(purchaseOption).toEqualTypeOf<
    (item: Item, options: { label?: string }) => { value: number; label: string; disabled: boolean }
  >();
});

test("分割代入で取り出す", () => {
  const fn = declaration(source, "toOption");
  expect(nodes(fn.body, "ObjectPattern").length).toBeGreaterThan(0);
});
