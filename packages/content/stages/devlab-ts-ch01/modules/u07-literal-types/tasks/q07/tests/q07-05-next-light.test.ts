// このファイルは書き換えないでください
import source from "../src/q07-05-next-light.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { nextLight } from "../src/q07-05-next-light";
test("問5 nextLight", () => {
  expect(nextLight("green")).toBe("yellow");
  expect(nextLight("yellow")).toBe("red");
  expect(nextLight("red")).toBe("green");
  expectTypeOf(nextLight).parameters.toEqualTypeOf<["green" | "yellow" | "red"]>();
  expectTypeOf(nextLight).returns.toEqualTypeOf<"green" | "yellow" | "red">();
});

test("3回進めると最初の色に戻る", () => {
  expect(nextLight(nextLight(nextLight("green")))).toBe("green");
});

test("引数と戻り値を明示する", () => {
  for (const name of ["nextLight"]) {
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
