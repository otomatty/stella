// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isPoint, validPoints } from "../src/q09-19-is-point";
test("問19 isPoint", () => {
  expect(isPoint({ x: 1, y: 2 })).toBe(true);
  expect(isPoint({ x: 1 })).toBe(false);
  expectTypeOf(isPoint).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(isPoint).guards.toEqualTypeOf<{ x: number; y: number }>();
});

test("validPoints の確認", () => {
  expect(validPoints([{ x: 0, y: 1 }, null, { x: 2, y: 1 }], (x, y) => x < y)).toStrictEqual([
    [0, 1],
  ]);
  expect(validPoints([{ x: 3, y: "1" }], () => true)).toStrictEqual([]);
  expectTypeOf(validPoints).toEqualTypeOf<
    (values: readonly unknown[], accept: (x: number, y: number) => boolean) => [number, number][]
  >();
  const calls: number[] = [];
  expect(
    validPoints(
      [
        { x: NaN, y: 1 },
        { x: 2, y: 3 },
        { x: 1, y: 0 },
      ],
      (x, y) => {
        calls.push(y);
        return x > y;
      },
    ),
  ).toStrictEqual([[1, 0]]);
  expect(calls).toStrictEqual([3, 0]);
  expect(isPoint({ x: NaN, y: 0 })).toBe(true);
});
