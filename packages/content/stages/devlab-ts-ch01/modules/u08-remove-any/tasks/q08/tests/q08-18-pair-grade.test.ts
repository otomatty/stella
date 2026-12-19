// このファイルは書き換えないでください
import source from "../src/q08-18-pair-grade.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { pairGrade } from "../src/q08-18-pair-grade";
test("問18 pairGrade", () => {
  expect(pairGrade("79", "80")).toBe("A");
  expect(pairGrade("59", "60")).toBe("B");
  expect(pairGrade("59", "59")).toBe("C");
  expect(pairGrade("80", "78")).toBe("B");
  expect(pairGrade("101", "99")).toBe("無効");
  expect(pairGrade("  ", "60")).toBe("無効");
  expect(pairGrade("70", "??")).toBe("無効");
  expectTypeOf(pairGrade).toEqualTypeOf<
    (first: string, second: string) => "A" | "B" | "C" | "無効"
  >();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["pairGrade"]) {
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
  expect(nodes(declaration(source, "pairGrade").body, "TSAnyKeyword")).toHaveLength(0);
});
