// このファイルは書き換えないでください
import source from "../src/q08-16-parse-score.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { parseScore } from "../src/q08-16-parse-score";
test("問16 parseScore", () => {
  expect(parseScore(" 80.5 ")).toBe(80.5);
  expect(parseScore("0")).toBe(0);
  expect(parseScore("100")).toBe(100);
  expect(() => parseScore("80点")).toThrow(Error);
  expect(() => parseScore("  ")).toThrow(Error);
  expect(() => parseScore("-1")).toThrow(Error);
  expect(() => parseScore("101")).toThrow(Error);
  expect(() => parseScore("Infinity")).toThrow(Error);
  expectTypeOf(parseScore).toEqualTypeOf<(raw: string) => number>();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["parseScore"]) {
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
  expect(nodes(declaration(source, "parseScore").body, "TSAnyKeyword")).toHaveLength(0);
});
