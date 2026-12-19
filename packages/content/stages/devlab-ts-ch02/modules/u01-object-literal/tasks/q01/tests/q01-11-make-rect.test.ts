// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { makeRect, fromCorners } from "../src/q01-11-make-rect";
test("問11 makeRect", () => {
  expect(makeRect(3, 4)).toEqual({ width: 3, height: 4 });
  expectTypeOf(makeRect).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(makeRect).returns.toEqualTypeOf<{ width: number; height: number }>();
});

test("fromCorners の確認", () => {
  expect(fromCorners({ x: 5, y: -1 }, { x: 2, y: 4 })).toStrictEqual({ width: 3, height: 5 });
  expect(fromCorners({ x: 2, y: 4 }, { x: 5, y: -1 })).toStrictEqual({ width: 3, height: 5 });
  expect(fromCorners({ x: 0, y: 1 }, { x: 0, y: 1 })).toStrictEqual({ width: 0, height: 0 });
  expectTypeOf(fromCorners).toEqualTypeOf<
    (a: { x: number; y: number }, b: { x: number; y: number }) => { width: number; height: number }
  >();
});
