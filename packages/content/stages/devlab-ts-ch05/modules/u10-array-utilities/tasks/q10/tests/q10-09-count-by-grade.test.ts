// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { countByGrade, type Student } from "../src/q10-09-count-by-grade";
test("問9 countByGrade", () => {
  const list = [
    { name: "山田", grade: 1, score: 80 },
    { name: "佐藤", grade: 2, score: 95 },
    { name: "鈴木", grade: 1, score: 60 },
  ];
  expect(countByGrade(list)).toEqual({ "1": 2, "2": 1 });
  expectTypeOf(countByGrade).parameters.toEqualTypeOf<[readonly Student[]]>();
  expectTypeOf(countByGrade).returns.toEqualTypeOf<{ [grade: string]: number }>();
});

test("同名の生徒、0点、境界の得点と空配列", () => {
  const a = Object.freeze({ name: "空", grade: 2, score: 0 });
  const b = Object.freeze({ name: "海", grade: 1, score: 90 });
  const c = Object.freeze({ name: "空", grade: 2, score: 60 });
  const students = Object.freeze([a, b, c]);
  expect(countByGrade(students)).toStrictEqual({ "2": 2, "1": 1 });
  expect(countByGrade([])).toStrictEqual({});
});
