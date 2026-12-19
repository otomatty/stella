// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { inGrade, type Student } from "../src/q10-04-in-grade";
test("問4 inGrade", () => {
  const list = [
    { name: "山田", grade: 1, score: 80 },
    { name: "佐藤", grade: 2, score: 95 },
    { name: "鈴木", grade: 1, score: 60 },
  ];
  expect(inGrade(list, 1).map((s) => s.name)).toEqual(["山田", "鈴木"]);
  expectTypeOf(inGrade).parameters.toEqualTypeOf<[readonly Student[], number]>();
  expectTypeOf(inGrade).returns.toEqualTypeOf<Student[]>();
});

test("同名の生徒、0点、境界の得点と空配列", () => {
  const a = Object.freeze({ name: "空", grade: 2, score: 0 });
  const b = Object.freeze({ name: "海", grade: 1, score: 90 });
  const c = Object.freeze({ name: "空", grade: 2, score: 60 });
  const students = Object.freeze([a, b, c]);
  expect(inGrade(students, 2)).toStrictEqual([a, c]);
  expect(inGrade([], 2)).toStrictEqual([]);
});
