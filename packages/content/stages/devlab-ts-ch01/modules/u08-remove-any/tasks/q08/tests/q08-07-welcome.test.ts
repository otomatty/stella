// このファイルは書き換えないでください
import source from "../src/q08-07-welcome.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { welcome } from "../src/q08-07-welcome";
test("問7 welcome", () => {
  expect(welcome(" May ")).toBe("ようこそ、MAY");
  expect(welcome(" u k ")).toBe("ようこそ、U K");
  expect(welcome("太郎")).toBe("ようこそ、太郎");
  expectTypeOf(welcome).toEqualTypeOf<(name: string) => string>();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["welcome"]) {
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
  expect(nodes(declaration(source, "welcome").body, "TSAnyKeyword")).toHaveLength(0);
});
