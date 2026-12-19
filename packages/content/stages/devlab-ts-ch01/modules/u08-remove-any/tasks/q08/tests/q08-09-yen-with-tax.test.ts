// このファイルは書き換えないでください
import source from "../src/q08-09-yen-with-tax.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { yenWithTax } from "../src/q08-09-yen-with-tax";
test("問9 yenWithTax", () => {
  expect(yenWithTax(105, 0.1)).toBe("116円");
  expect(yenWithTax(1999, 0)).toBe("1999円");
  expect(yenWithTax(150, 0.08)).toBe("162円");
  expectTypeOf(yenWithTax).toEqualTypeOf<(price: number, rate: number) => string>();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["yenWithTax"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeTruthy();
    expect(
      fn.params.every(
        (p) =>
          p.type === "Identifier" && p.typeAnnotation !== null && p.typeAnnotation !== undefined,
      ),
      name,
    ).toBe(true);
  }
  expect(nodes(declaration(source, "yenWithTax").body, "TSAnyKeyword")).toHaveLength(0);
});
