// このファイルは書き換えないでください
import source from "../src/q04-20-all-positive.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { allPositive, shipment } from "../src/q04-20-all-positive";
test("問20 allPositive", () => {
  expect(allPositive([1, 2, 3])).toBe(true);
  expect(allPositive([1, 0, 3])).toBe(false);
  expectTypeOf(allPositive).parameters.toEqualTypeOf<[readonly number[]]>();
  expectTypeOf(allPositive).returns.toEqualTypeOf<boolean>();
});

test("境界と組み合わせ", () => {
  expect(allPositive([])).toBe(true);
  expect(allPositive([2, 1, 0])).toBe(false);
});

test("shipment の確認", () => {
  expect(
    shipment([
      { name: "米", stock: 2, count: 2 },
      { name: "茶", stock: 1 },
    ]),
  ).toStrictEqual({ ready: true, total: 3, missing: [] });
  expect(
    shipment([
      { name: "米", stock: 2, count: 0 },
      { name: "豆", stock: 4 },
      { name: "茶", stock: 0 },
    ]),
  ).toStrictEqual({ ready: false, total: 0, missing: ["米", "茶"] });
  expect(shipment([])).toStrictEqual({ ready: false, total: 0, missing: [] });
  expect(shipment([{ name: "豆", stock: 5, count: -1 }])).toStrictEqual({
    ready: false,
    total: 0,
    missing: ["豆"],
  });
  expectTypeOf(shipment).toEqualTypeOf<
    (lines: readonly { name: string; stock: number; count?: number }[]) => {
      ready: boolean;
      total: number;
      missing: string[];
    }
  >();
  const rows = Object.freeze([Object.freeze({ name: "本", stock: 1, count: 2 })]);
  expect(shipment(rows)).toStrictEqual({ ready: false, total: 0, missing: ["本"] });
});

test("在庫と個数を分割代入し、省略と0を区別する", () => {
  const body = declaration(source, "shipment").body;
  const functions = [
    ...nodes(body, "ArrowFunctionExpression"),
    ...nodes(body, "FunctionExpression"),
  ];
  const patterns = nodes([body, ...functions.map((fn) => [fn.params, fn.body])], "ObjectPattern");
  const keys = patterns
    .flatMap((p) => nodes(p.properties, "Property"))
    .flatMap((p) => nodes(p.key, "Identifier"))
    .map((key) => key.name);
  expect(keys).toContain("stock");
  expect(keys).toContain("count");
  expect(
    shipment([
      { name: "ゼロ", stock: 3, count: 0 },
      { name: "在庫なし", stock: 0 },
      { name: "通常", stock: 1 },
    ]),
  ).toStrictEqual({ ready: false, total: 0, missing: ["ゼロ", "在庫なし"] });
});
