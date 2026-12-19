// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { makeColor, blend } from "../src/q01-19-make-color";
test("問19 makeColor", () => {
  expect(makeColor(0, 128, 255)).toEqual({ r: 0, g: 128, b: 255 });
  expectTypeOf(makeColor).parameters.toEqualTypeOf<[number, number, number]>();
  expectTypeOf(makeColor).returns.toEqualTypeOf<{ r: number; g: number; b: number }>();
});

test("blend の確認", () => {
  expect(blend({ r: 0, g: 10, b: 255 }, { r: 255, g: 20, b: 0 })).toStrictEqual({
    r: 128,
    g: 15,
    b: 128,
  });
  expect(blend({ r: 1, g: 0, b: 4 }, { r: 2, g: 4, b: 10 })).toStrictEqual({ r: 2, g: 2, b: 7 });
  expectTypeOf(blend).toEqualTypeOf<
    (
      a: { r: number; g: number; b: number },
      b: { r: number; g: number; b: number },
    ) => { r: number; g: number; b: number }
  >();
  const a = Object.freeze({ r: 1, g: 20, b: 3 });
  const b = Object.freeze({ r: 3, g: 5, b: 1 });
  expect(blend(a, b)).toStrictEqual({ r: 2, g: 13, b: 2 });
  expect(blend(a, a)).not.toBe(a);
});

test("境界と組み合わせ", () => {
  expect(() => blend({ r: 0, g: 0, b: 256 }, { r: 0, g: 0, b: 0 })).toThrow(Error);
  expect(() => blend({ r: 0, g: 0, b: 0 }, { r: 1, g: 0.5, b: 1 })).toThrow(Error);
  expect(() => blend({ r: -1, g: 0, b: 0 }, { r: 255, g: 0, b: 0 })).toThrow(Error);
});
