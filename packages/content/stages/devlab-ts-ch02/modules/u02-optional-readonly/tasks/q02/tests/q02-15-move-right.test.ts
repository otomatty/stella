// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { moveRight, shift } from "../src/q02-15-move-right";
test("問15 moveRight", () => {
  const point = { x: 1, y: 2 };
  expect(moveRight(point)).toEqual({ x: 2, y: 2 });
  expect(point).toEqual({ x: 1, y: 2 });
  expectTypeOf(moveRight).parameters.toEqualTypeOf<[{ readonly x: number; readonly y: number }]>();
  expectTypeOf(moveRight).returns.toEqualTypeOf<{ readonly x: number; readonly y: number }>();
});

test("shift の確認", () => {
  expect(shift({ x: 2, y: 4 }, {})).toStrictEqual({ x: 3, y: 4 });
  expect(shift({ x: 2, y: 4 }, { steps: 0 })).toStrictEqual({ x: 2, y: 4 });
  expect(shift({ x: 2, y: 4 }, { steps: 5, max: 3 })).toStrictEqual({ x: 3, y: 4 });
  expect(shift({ x: 2, y: 4 }, { max: 0 })).toStrictEqual({ x: 0, y: 4 });
  expectTypeOf(shift).toEqualTypeOf<
    (
      point: { readonly x: number; readonly y: number },
      options: { steps?: number; max?: number },
    ) => { readonly x: number; readonly y: number }
  >();
  const p = Object.freeze({ x: 0, y: 2 });
  expect(shift(p, { steps: 0 })).not.toBe(p);
});
