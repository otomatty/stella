// このファイルは書き換えないでください
import source from "../src/q01-15-shipping-fee.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, test } from "vitest";
import { shippingFee } from "../src/q01-15-shipping-fee";
test("問15 shippingFee", () => {
  expect(shippingFee(2000, false)).toBe(500);
  expect(shippingFee(3000, false)).toBe(0);
  expect(shippingFee(100, true)).toBe(0);
});

test("無料になる直前の会員と非会員", () => {
  expect(shippingFee(2999, false)).toBe(500);
  expect(shippingFee(2999, true)).toBe(0);
});

test("let で宣言した送料に代入する", () => {
  const body = declaration(source, "shippingFee").body;
  const vars = nodes(body, "VariableDeclaration")
    .filter((v) => v.kind === "let")
    .flatMap((v) => nodes(v.declarations, "VariableDeclarator"))
    .flatMap((v) => nodes(v.id, "Identifier"))
    .map((v) => v.name);
  const writes = nodes(body, "AssignmentExpression").some((v) =>
    nodes(v.left, "Identifier").some((x) => vars.includes(x.name)),
  );
  expect(writes).toBe(true);
});
