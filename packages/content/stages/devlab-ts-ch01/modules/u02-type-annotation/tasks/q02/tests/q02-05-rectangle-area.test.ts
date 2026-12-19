// このファイルは書き換えないでください
import source from "../src/q02-05-rectangle-area.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { rectangleArea } from "../src/q02-05-rectangle-area";
test("問5 rectangleArea", () => {
  expect(rectangleArea(3, 4)).toBe(12);
  expect(rectangleArea(10, 0)).toBe(0);
  expectTypeOf(rectangleArea).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(rectangleArea).returns.toEqualTypeOf<number>();
});

test("縦横が違う長方形と小数", () => {
  expect(rectangleArea(2.5, 3)).toBe(7.5);
  expect(rectangleArea(1, 9)).toBe(9);
});

test("引数と戻り値を明示する", () => {
  for (const name of ["rectangleArea"]) {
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
