// このファイルは書き換えないでください
import source from "../src/q07-13-move-x.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { moveX, moveOnLine } from "../src/q07-13-move-x";
test("問13 moveX", () => {
  expect(moveX(5, "left")).toBe(4);
  expect(moveX(5, "right")).toBe(6);
  expectTypeOf(moveX).parameters.toEqualTypeOf<[number, "left" | "right"]>();
  expectTypeOf(moveX).returns.toEqualTypeOf<number>();
});

test("moveOnLine の確認", () => {
  expect(moveOnLine(0, "left", 4)).toBe(0);
  expect(moveOnLine(4, "right", 4)).toBe(4);
  expect(moveOnLine(2, "left", 4)).toBe(1);
  expect(moveOnLine(1, "right", 4)).toBe(2);
  expectTypeOf(moveOnLine).toEqualTypeOf<
    (x: number, direction: "left" | "right", max: number) => number
  >();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["moveX", "moveOnLine"]) {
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
