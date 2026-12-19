// このファイルは書き換えないでください
import source from "../src/q08-15-matches.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { matches } from "../src/q08-15-matches";
test("問15 matches", () => {
  expect(matches(" Code Lab ", " LAB ", false)).toBe(true);
  expect(matches("Code Lab", "lab", true)).toBe(false);
  expect(matches(" Lab ", "LAB", true)).toBe(true);
  expect(matches("abc", " ", false)).toBe(false);
  expect(matches("abc", "D", false)).toBe(false);
  expectTypeOf(matches).toEqualTypeOf<(text: string, word: string, exact: boolean) => boolean>();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["matches"]) {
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
  expect(nodes(declaration(source, "matches").body, "TSAnyKeyword")).toHaveLength(0);
});
