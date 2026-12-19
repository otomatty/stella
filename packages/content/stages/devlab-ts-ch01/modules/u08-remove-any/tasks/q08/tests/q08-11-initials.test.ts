// このファイルは書き換えないでください
import source from "../src/q08-11-initials.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { initials } from "../src/q08-11-initials";
test("問11 initials", () => {
  expect(initials(" a ", "bob")).toBe("AB");
  expect(initials(" ", "青")).toBe("?青");
  expect(initials("a", "")).toBe("A?");
  expect(initials("", "")).toBe("??");
  expectTypeOf(initials).toEqualTypeOf<(a: string, b: string) => string>();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["initials"]) {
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
  expect(nodes(declaration(source, "initials").body, "TSAnyKeyword")).toHaveLength(0);
});
