// このファイルは書き換えないでください
import source from "../src/q08-02-greet.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { greet } from "../src/q08-02-greet";
test("問2 greet", () => {
  expect(greet("山田")).toBe("こんにちは、山田さん");
  expectTypeOf(greet).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(greet).returns.toEqualTypeOf<string>();
});

test("複数文字の名前と空文字", () => {
  expect(greet("春 樹")).toBe("こんにちは、春 樹さん");
  expect(greet("")).toBe("こんにちは、さん");
});

test("引数と戻り値を明示する", () => {
  for (const name of ["greet"]) {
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
  expect(nodes(declaration(source, "greet").body, "TSAnyKeyword")).toHaveLength(0);
});
