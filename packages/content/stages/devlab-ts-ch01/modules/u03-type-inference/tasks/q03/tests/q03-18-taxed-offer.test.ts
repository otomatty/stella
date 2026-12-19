// このファイルは書き換えないでください
import source from "../src/q03-18-taxed-offer.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { taxedOffer } from "../src/q03-18-taxed-offer";
test("問18 taxedOffer", () => {
  expect(taxedOffer(120, 21)).toBe(108);
  expect(taxedOffer(300, 300)).toBe(0);
  expect(taxedOffer(99, 100)).toBeUndefined();
  expect(taxedOffer(100, -3)).toBeUndefined();
  expect(taxedOffer(100, 0)).toBe(110);

  expectTypeOf(taxedOffer).returns.toEqualTypeOf<number | undefined>();
});

test("関数の戻り値と中間の変数は推論に任せる", () => {
  for (const name of ["taxedOffer"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeFalsy();
    for (const variable of nodes(fn.body, "VariableDeclarator")) {
      expect(nodes(variable.id, "TSTypeAnnotation"), name).toHaveLength(0);
    }
  }
  const vars = nodes(declaration(source, "taxedOffer").body, "VariableDeclaration")
    .filter((v) => v.kind === "const")
    .flatMap((v) => nodes(v.declarations, "VariableDeclarator"));
  expect(vars.length).toBeGreaterThanOrEqual(2);
});
