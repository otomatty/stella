// このファイルは書き換えないでください
import source from "../src/q06-08-to-point.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { toPoint, relativePoint } from "../src/q06-08-to-point";
test("問8 toPoint", () => {
  expect(toPoint(1, 2)).toEqual([1, 2]);
  expectTypeOf(toPoint).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(toPoint).returns.toEqualTypeOf<[number, number]>();
});

test("relativePoint の確認", () => {
  expect(relativePoint({ x: 3, y: 2 }, { x: 1, y: 7 })).toStrictEqual([-2, 5]);
  expect(relativePoint({ x: 0, y: 1 }, { x: 0, y: 1 })).toStrictEqual([0, 0]);
  const fn = declaration(source, "relativePoint");
  expect(
    nodes([fn.params[1], fn.body], "ObjectPattern").some((pattern) => {
      const names = nodes(pattern.properties, "Property")
        .flatMap((p) => nodes(p.key, "Identifier"))
        .map((id) => id.name);
      return names.includes("x") && names.includes("y");
    }),
  ).toBe(true);
  expect(
    relativePoint(Object.freeze({ x: -1, y: 4 }), Object.freeze({ x: 3, y: -2 })),
  ).toStrictEqual([4, -6]);
  expectTypeOf(relativePoint).toEqualTypeOf<
    (
      origin: { readonly x: number; readonly y: number },
      target: { readonly x: number; readonly y: number },
    ) => [number, number]
  >();
});
