// このファイルは書き換えないでください
import source from "../src/q02-09-grade-point.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { gradePoint, gradeFor } from "../src/q02-09-grade-point";
test("問9 gradePoint", () => {
  expect(gradePoint("A")).toBe(4);
  expect(gradePoint("B")).toBe(3);
  expect(gradePoint("F")).toBe(0);
  expectTypeOf(gradePoint).parameters.toEqualTypeOf<["A" | "B" | "C" | "D" | "F"]>();
  expectTypeOf(gradePoint).returns.toEqualTypeOf<number>();
});

test("gradeFor の確認", () => {
  expect(gradeFor(90)).toBe(4);
  expect(gradeFor(89)).toBe(3);
  expect(gradeFor(70)).toBe(2);
  expect(gradeFor(60)).toBe(1);
  expect(gradeFor(59)).toBe(0);
  expect(() => gradeFor(101)).toThrow(Error);
  expect(() => gradeFor(80.5)).toThrow(Error);
  expectTypeOf(gradeFor).toEqualTypeOf<(score: number) => number>();
});

test("引数を switch で分岐する", () => {
  for (const name of ["gradePoint"]) {
    const fn = declaration(source, name);
    const params = nodes(fn.params, "Identifier").map((id) => id.name);
    const switches = nodes(fn.body, "SwitchStatement");
    expect(
      switches.some(
        (s) =>
          nodes(s.discriminant, "Identifier").some((id) => params.includes(id.name)) &&
          nodes(s.cases, "SwitchCase").filter((c) => c.test !== null).length >= 2,
      ),
      name,
    ).toBe(true);
  }
});
