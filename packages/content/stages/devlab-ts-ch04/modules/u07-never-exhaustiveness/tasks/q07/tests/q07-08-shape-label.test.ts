// このファイルは書き換えないでください
import source from "../src/q07-08-shape-label.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { shapeLabel, type Shape } from "../src/q07-08-shape-label";
test("問8 shapeLabel", () => {
  expect(shapeLabel({ kind: "circle", radius: 2 })).toBe("円（半径 2）");
  expect(shapeLabel({ kind: "square", size: 3 })).toBe("正方形（1辺 3）");
  expectTypeOf(shapeLabel).parameters.toEqualTypeOf<[Shape]>();
  expectTypeOf(shapeLabel).returns.toEqualTypeOf<string>();
});

test("default で処理し忘れを検査する", () => {
  for (const name of ["shapeLabel"]) {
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
