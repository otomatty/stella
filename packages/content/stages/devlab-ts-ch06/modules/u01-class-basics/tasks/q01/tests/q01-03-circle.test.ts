// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { Circle } from "../src/q01-03-circle";

test("問3 Circle", () => {
  const c = new Circle(1);
  expect(c.area()).toBeCloseTo(Math.PI);
  expect(c.circumference()).toBeCloseTo(2 * Math.PI);
  expectTypeOf(Circle).constructorParameters.toEqualTypeOf<[radius: number]>();
  expectTypeOf<Circle["area"]>().toEqualTypeOf<() => number>();
  expectTypeOf<Circle["circumference"]>().toEqualTypeOf<() => number>();
});

test("境界と組み合わせ", () => {
  expect(new Circle(0).area()).toBe(0);
  expect(new Circle(2).circumference()).toBeCloseTo(4 * Math.PI);
});
