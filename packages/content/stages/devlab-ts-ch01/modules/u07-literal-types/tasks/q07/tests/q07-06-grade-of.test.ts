// このファイルは書き換えないでください
import source from "../src/q07-06-grade-of.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { gradeOf } from "../src/q07-06-grade-of";
test("問6 gradeOf", () => {
  expect(gradeOf(80)).toBe("A");
  expect(gradeOf(75)).toBe("B");
  expect(gradeOf(10)).toBe("C");
  expectTypeOf(gradeOf).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(gradeOf).returns.toEqualTypeOf<"A" | "B" | "C">();
});

test("境界と組み合わせ", () => {
  expect(gradeOf(79)).toBe("B");
  expect(gradeOf(60)).toBe("B");
  expect(gradeOf(59)).toBe("C");
});

test("引数と戻り値を明示する", () => {
  for (const name of ["gradeOf"]) {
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
