// このファイルは書き換えないでください
import source from "../src/q07-19-scale-shape.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { scaleShape, type Shape, scaleAll } from "../src/q07-19-scale-shape";
test("問19 scaleShape", () => {
  expect(scaleShape({ kind: "square", size: 2 }, 3)).toEqual({ kind: "square", size: 6 });
  expect(scaleShape({ kind: "circle", radius: 1 }, 2)).toEqual({ kind: "circle", radius: 2 });
  expectTypeOf(scaleShape).parameters.toEqualTypeOf<[Shape, number]>();
  expectTypeOf(scaleShape).returns.toEqualTypeOf<Shape>();
});

test("scaleAll の確認", () => {
  expect(
    scaleAll(
      [
        { kind: "square", size: 3 },
        { kind: "circle", radius: 2 },
      ],
      0.5,
    ),
  ).toStrictEqual([
    { kind: "square", size: 1.5 },
    { kind: "circle", radius: 1 },
  ]);
  expect(() => scaleAll([], "2")).toThrow(Error);
  expect(() => scaleAll([], 0)).toThrow(Error);
  expect(() => scaleAll([], Infinity)).toThrow(Error);
  expectTypeOf(scaleAll).toEqualTypeOf<(shapes: readonly Shape[], factor: unknown) => Shape[]>();
  const shape = Object.freeze({ kind: "square", size: 2 } as const);
  expect(scaleAll(Object.freeze([shape]), 2)).toStrictEqual([{ kind: "square", size: 4 }]);
});

test("default で処理し忘れを検査する", () => {
  for (const name of ["scaleShape"]) {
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
