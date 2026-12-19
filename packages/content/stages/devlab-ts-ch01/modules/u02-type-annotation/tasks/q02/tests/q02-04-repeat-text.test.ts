// このファイルは書き換えないでください
import source from "../src/q02-04-repeat-text.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { repeatText } from "../src/q02-04-repeat-text";
test("問4 repeatText", () => {
  expect(repeatText("ab", 3)).toBe("ababab");

  expectTypeOf(repeatText).parameters.toEqualTypeOf<[string, number]>();
  expectTypeOf(repeatText).returns.toEqualTypeOf<string>();
});

test("複数文字をまとめて繰り返す", () => {
  expect(repeatText("AB", 2)).toBe("ABAB");
  expect(repeatText("x", 0)).toBe("");
});

test("引数と戻り値を明示する", () => {
  for (const name of ["repeatText"]) {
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
