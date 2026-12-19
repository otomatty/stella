// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { Vector } from "../src/q01-18-vector";

test("問18 Vector", () => {
  const v = new Vector(1, 2).plus(new Vector(2, 2));
  expect(v.x).toBe(3);
  expect(v.y).toBe(4);
  expect(v.length()).toBe(5);
  expectTypeOf(Vector).constructorParameters.toEqualTypeOf<[x: number, y: number]>();
  expectTypeOf<Vector["plus"]>().toEqualTypeOf<(other: Vector) => Vector>();
  expectTypeOf<Vector["length"]>().toEqualTypeOf<() => number>();
});

test("状態の変化と境界", () => {
  const a = new Vector(1, 0);
  const b = new Vector(2, 0);
  const road = a.path(b, new Vector(0, 4));
  expect(road.map((p) => p.length())).toStrictEqual([3, 5]);
  expect(road[1]?.y).toBe(4);
  expect(a.x).toBe(1);
  expect(b.x).toBe(2);
  expect(a.path()).toStrictEqual([]);
});
