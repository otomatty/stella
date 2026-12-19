// このファイルは書き換えないでください
import source from "../src/q03-19-combine.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { combine, translate } from "../src/q03-19-combine";
test("問19 combine", () => {
  expect(combine({ x: 1 }, { y: 2 })).toEqual({ x: 1, y: 2 });
  expectTypeOf(combine).parameters.toEqualTypeOf<[{ x: number }, { y: number }]>();
  expectTypeOf(combine).returns.toEqualTypeOf<{ x: number; y: number }>();
});

test("translate の確認", () => {
  expect(translate(Object.freeze({ x: 3, y: -2 }), { x: -5 })).toStrictEqual({
    x: -2,
    y: -2,
    distance: 4,
  });
  expect(translate({ x: 4, y: 3 }, { x: 0, y: -3 })).toStrictEqual({ x: 4, y: 0, distance: 4 });
  expect(translate({ x: -2, y: 4 }, {})).toStrictEqual({ x: -2, y: 4, distance: 6 });
  expectTypeOf(translate).toEqualTypeOf<
    (
      point: { readonly x: number; readonly y: number },
      delta: { x?: number; y?: number },
    ) => { x: number; y: number; distance: number }
  >();
});

test("スプレッド構文で新しいオブジェクトを作る", () => {
  const fn = declaration(source, "combine");
  expect(nodes(fn.body, "SpreadElement").length).toBeGreaterThan(0);
});
