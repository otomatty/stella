// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { gradeFrom, type Grade, termGrade } from "../src/q02-15-grade-from";
test("問15 gradeFrom", () => {
  expectTypeOf<Grade>().toEqualTypeOf<"A" | "B" | "C" | "D">();
  expect(gradeFrom(90)).toBe("A");
  expect(gradeFrom(75)).toBe("B");
  expect(gradeFrom(50)).toBe("C");
  expect(gradeFrom(49)).toBe("D");
  expectTypeOf(gradeFrom).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(gradeFrom).returns.toEqualTypeOf<Grade>();
});

test("境界と組み合わせ", () => {
  expect(gradeFrom(89)).toBe("B");
  expect(gradeFrom(70)).toBe("B");
  expect(gradeFrom(69)).toBe("C");
});

test("termGrade の確認", () => {
  expect(termGrade([89, 90, "欠席"])).toBe("B");
  expect(termGrade(["欠席"])).toBe("未評価");
  expect(termGrade([0, 100])).toBe("C");
  expectTypeOf(termGrade).toEqualTypeOf<
    (scores: readonly (number | "欠席")[]) => Grade | "未評価"
  >();
});
