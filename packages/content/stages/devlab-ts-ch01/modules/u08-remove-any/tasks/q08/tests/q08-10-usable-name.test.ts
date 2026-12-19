// このファイルは書き換えないでください
import source from "../src/q08-10-usable-name.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { usableName } from "../src/q08-10-usable-name";
test("問10 usableName", () => {
  expect(usableName(" Ada ", 3)).toBe(true);
  expect(usableName("Ada", 2)).toBe(false);
  expect(usableName(" ", 3)).toBe(false);
  expect(usableName("x", 0)).toBe(false);
  expectTypeOf(usableName).toEqualTypeOf<(text: string, max: number) => boolean>();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["usableName"]) {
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
  expect(nodes(declaration(source, "usableName").body, "TSAnyKeyword")).toHaveLength(0);
});
