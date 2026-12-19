// このファイルは書き換えないでください
import source from "../src/q06-08-id-label.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { idLabel, type Named, type Identified } from "../src/q06-08-id-label";
test("問8 idLabel", () => {
  expect(idLabel({ id: 3, name: "山田" })).toBe("#3 山田");
  expectTypeOf(idLabel).parameters.toEqualTypeOf<[Named & Identified]>();
  expectTypeOf(idLabel).returns.toEqualTypeOf<string>();
});

test("番号が0の場合", () => {
  expect(idLabel({ name: "注文", id: 0 })).toBe("#0 注文");
});

test("宣言で型を組み合わせる", () => {
  const fn = declaration(source, "idLabel");
  expect(nodes([fn.params, fn.returnType], "TSIntersectionType").length).toBeGreaterThan(0);
});
