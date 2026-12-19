// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { groupByGrade, type Student } from "../src/q10-08-group-by-grade";
test("問8 groupByGrade", () => {
  const list = [
    { name: "山田", grade: 1, score: 80 },
    { name: "佐藤", grade: 2, score: 95 },
    { name: "鈴木", grade: 1, score: 60 },
  ];
  const groups = groupByGrade(list);
  expect(groups["1"]?.map((s) => s.name)).toEqual(["山田", "鈴木"]);
  expect(groups["2"]?.map((s) => s.name)).toEqual(["佐藤"]);
  expectTypeOf(groupByGrade).parameters.toEqualTypeOf<[readonly Student[]]>();
  expectTypeOf(groupByGrade).returns.toEqualTypeOf<{ [grade: string]: Student[] }>();
});

test("同名の生徒、0点、境界の得点と空配列", () => {
  const a = Object.freeze({ name: "空", grade: 2, score: 0 });
  const b = Object.freeze({ name: "海", grade: 1, score: 90 });
  const c = Object.freeze({ name: "空", grade: 2, score: 60 });
  const students = Object.freeze([a, b, c]);
  expect(groupByGrade(students)).toStrictEqual({ "2": [a, c], "1": [b] });
  expect(groupByGrade([])).toStrictEqual({});
});
