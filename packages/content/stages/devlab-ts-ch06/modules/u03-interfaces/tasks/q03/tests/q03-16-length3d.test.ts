// このファイルは書き換えないでください
import source from "../src/q03-16-length3d.ts?raw";
import { contract } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type Point2D, type Point3D, length3d, nearest } from "../src/q03-16-length3d";

test("問16 length3d", () => {
  expect(length3d({ x: 1, y: 2, z: 2 })).toBe(3);
  const point: Point3D = { x: 1, y: 2, z: 3 };
  const flat: Point2D = point;
  expect(flat.x).toBe(1);
  expectTypeOf(length3d).parameters.toEqualTypeOf<[Point3D]>();
  expectTypeOf(length3d).returns.toEqualTypeOf<number>();
});

test("nearest の確認", () => {
  expectTypeOf(nearest).toEqualTypeOf<
    (points: readonly Point3D[], accept: (p: Point2D) => boolean) => Point3D | undefined
  >();
  const a = { x: 0, y: 0, z: 3 };
  const b = { x: -1, y: 0, z: 1 };
  const c = { x: 3, y: 0, z: 0 };
  expect(nearest([a, b, c], (p) => p.x >= 0)).toBe(a);
  expect(nearest([a, b, c], () => true)).toBe(b);
  expect(nearest([a], () => false)).toBeUndefined();
  expect(nearest([], () => true)).toBeUndefined();
});

test("interface と実装・継承の宣言", () => {
  expect(contract(source, "Point2D")).toBe(true);
  expect(contract(source, "Point3D", "Point2D")).toBe(true);
});
