// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { middleOf, studentReport } from "../src/q01-20-middle-of";
test("問20 middleOf", () => {
  expect(middleOf({ start: 2, end: 8 })).toBe(5);
  expect(middleOf({ start: 0, end: 1 })).toBe(0.5);
  expectTypeOf(middleOf).parameters.toEqualTypeOf<[{ start: number; end: number }]>();
  expectTypeOf(middleOf).returns.toEqualTypeOf<number>();
});

test("studentReport の確認", () => {
  expect(studentReport(" 空 ", 80, 79, 80)).toStrictEqual({
    name: "空",
    average: 80,
    label: "空：80点（A）",
  });
  expect(studentReport("山", 60, 59, 60)).toStrictEqual({
    name: "山",
    average: 60,
    label: "山：60点（B）",
  });
  expect(studentReport("川", 0, 0, 100)).toStrictEqual({
    name: "川",
    average: 33,
    label: "川：33点（C）",
  });
  expect(() => studentReport(" ", 70, 80, 90)).toThrow(Error);
  expectTypeOf(studentReport).toEqualTypeOf<
    (
      name: string,
      math: number,
      english: number,
      science: number,
    ) => { name: string; average: number; label: string }
  >();
});
