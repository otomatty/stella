// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { bestStudent, type Student } from "../src/q10-03-best-student";
test("問3 bestStudent", () => {
  const a = { name: "山田", grade: 1, score: 80 };
  const b = { name: "佐藤", grade: 2, score: 95 };
  expect(bestStudent([a, b])).toBe(b);
  expect(bestStudent([])).toBeUndefined();
  expectTypeOf(bestStudent).parameters.toEqualTypeOf<[readonly Student[]]>();
  expectTypeOf(bestStudent).returns.toEqualTypeOf<Student | undefined>();
});

test("境界と組み合わせ", () => {
  expect(
    bestStudent(
      Object.freeze([
        { name: "空", grade: 1, score: 60 },
        { name: "海", grade: 2, score: 90 },
        { name: "山", grade: 1, score: 90 },
      ]),
    ),
  ).toStrictEqual({ name: "海", grade: 2, score: 90 });
  expect(bestStudent([{ name: "星", grade: 2, score: 0 }])).toStrictEqual({
    name: "星",
    grade: 2,
    score: 0,
  });
});
