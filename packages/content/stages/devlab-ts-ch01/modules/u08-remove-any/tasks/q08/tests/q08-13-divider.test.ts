// このファイルは書き換えないでください
import source from "../src/q08-13-divider.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { divider } from "../src/q08-13-divider";
test("問13 divider", () => {
  expect(divider(" ab ", 2)).toBe("abab");
  expect(divider("-", 5)).toBe("-----");
  expect(() => divider(" ", 1)).toThrow(Error);
  expect(() => divider("x", 0)).toThrow(Error);
  expect(() => divider("x", 6)).toThrow(Error);
  expectTypeOf(divider).toEqualTypeOf<(text: string, times: number) => string>();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["divider"]) {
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
  expect(nodes(declaration(source, "divider").body, "TSAnyKeyword")).toHaveLength(0);
});
