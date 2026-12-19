// このファイルは書き換えないでください
import source from "../src/q02-12-format-yen.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { formatYen, taxLabel } from "../src/q02-12-format-yen";
test("問12 formatYen", () => {
  expect(formatYen(1234)).toBe("1,234円");
  expect(formatYen(1000000)).toBe("1,000,000円");
  expectTypeOf(formatYen).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(formatYen).returns.toEqualTypeOf<string>();
});

test("桁が繰り上がる前後", () => {
  expect(formatYen(0)).toBe("0円");
  expect(formatYen(999)).toBe("999円");
  expect(formatYen(1000)).toBe("1,000円");
});

test("taxLabel の確認", () => {
  expect(taxLabel(399, 3)).toBe("1,316円");
  expect(taxLabel(0, 3)).toBe("0円");
  expect(taxLabel(9, 2)).toBe("19円");
  expectTypeOf(taxLabel).toEqualTypeOf<(price: number, quantity: number) => string>();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["formatYen", "taxLabel"]) {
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
});
