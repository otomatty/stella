// このファイルは書き換えないでください
import source from "../src/q07-07-shape-area.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { shapeArea, type Shape, shapeTotal } from "../src/q07-07-shape-area";
test("問7 shapeArea", () => {
  expect(shapeArea({ kind: "circle", radius: 2 })).toBeCloseTo(4 * Math.PI);
  expect(shapeArea({ kind: "square", size: 3 })).toBe(9);
  expectTypeOf(shapeArea).parameters.toEqualTypeOf<[Shape]>();
  expectTypeOf(shapeArea).returns.toEqualTypeOf<number>();
});

test("shapeTotal の確認", () => {
  expect(
    shapeTotal([
      { kind: "circle", radius: 1 },
      { kind: "square", size: 3 },
    ]),
  ).toBeCloseTo(Math.PI + 9);
  expect(shapeTotal([])).toBe(0);
  expectTypeOf(shapeTotal).toEqualTypeOf<(shapes: readonly Shape[]) => number>();
});

test("default で処理し忘れを検査する", () => {
  for (const name of ["shapeArea"]) {
    const fn = declaration(source, name);
    const choices = nodes(fn.body, "SwitchStatement");
    const exhaustive = choices.some((s) => {
      const targets = nodes(s.discriminant, "Identifier").map((i) => i.name);
      return nodes(s.cases, "SwitchCase").some(
        (c) =>
          c.test === null &&
          nodes(c.consequent, "CallExpression").some((call) => {
            const args: readonly unknown[] = Array.isArray(call.arguments) ? call.arguments : [];
            const arg = args[0];
            return (
              nodes(call.callee, "Identifier").some(
                (callee) => callee === call.callee && callee.name === "assertNever",
              ) &&
              args.length === 1 &&
              nodes(arg, "Identifier").some((id) => id === arg && targets.includes(id.name))
            );
          }),
      );
    });
    expect(exhaustive, name).toBe(true);
  }
});
