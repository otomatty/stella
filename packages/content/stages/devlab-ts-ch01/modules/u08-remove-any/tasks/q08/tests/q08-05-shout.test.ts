// このファイルは書き換えないでください
import source from "../src/q08-05-shout.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { shout } from "../src/q08-05-shout";
test("問5 shout", () => {
  expect(shout("abc")).toBe("ABC");
  expectTypeOf(shout).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(shout).returns.toEqualTypeOf<string>();
});

test("大小の混在と空文字", () => {
  expect(shout("cOdE")).toBe("CODE");
  expect(shout("")).toBe("");
});

test("引数と戻り値を明示する", () => {
  for (const name of ["shout"]) {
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
  expect(nodes(declaration(source, "shout").body, "TSAnyKeyword")).toHaveLength(0);
});
