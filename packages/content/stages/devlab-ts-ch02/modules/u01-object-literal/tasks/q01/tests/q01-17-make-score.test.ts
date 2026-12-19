// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { makeScore, correctScore } from "../src/q01-17-make-score";
test("問17 makeScore", () => {
  expect(makeScore(80, 70, 90)).toEqual({ math: 80, english: 70, science: 90 });
  expectTypeOf(makeScore).parameters.toEqualTypeOf<[number, number, number]>();
  expectTypeOf(makeScore).returns.toEqualTypeOf<{
    math: number;
    english: number;
    science: number;
  }>();
});

test("correctScore の確認", () => {
  expect(correctScore(-1, 90.5, 120)).toStrictEqual({ math: 0, english: 91, science: 100 });
  expect(correctScore(102, -1, 30.4)).toStrictEqual({ math: 100, english: 0, science: 30 });
  expect(correctScore(0, 110, -5)).toStrictEqual({ math: 0, english: 100, science: 0 });
  expectTypeOf(correctScore).toEqualTypeOf<
    (
      math: number,
      english: number,
      science: number,
    ) => { math: number; english: number; science: number }
  >();
});
