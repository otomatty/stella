// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { passedStudents, type Student } from "../src/q10-05-passed-students";
test("問5 passedStudents", () => {
  const list = [
    { name: "山田", grade: 1, score: 80 },
    { name: "鈴木", grade: 1, score: 60 },
  ];
  expect(passedStudents(list, 70).map((s) => s.name)).toEqual(["山田"]);
  expectTypeOf(passedStudents).parameters.toEqualTypeOf<[readonly Student[], number]>();
  expectTypeOf(passedStudents).returns.toEqualTypeOf<Student[]>();
});

test("同名の生徒、0点、境界の得点と空配列", () => {
  const a = Object.freeze({ name: "空", grade: 2, score: 0 });
  const b = Object.freeze({ name: "海", grade: 1, score: 90 });
  const c = Object.freeze({ name: "空", grade: 2, score: 60 });
  const students = Object.freeze([a, b, c]);
  expect(passedStudents(students, 60)).toStrictEqual([b, c]);
  expect(passedStudents([], 60)).toStrictEqual([]);
});
