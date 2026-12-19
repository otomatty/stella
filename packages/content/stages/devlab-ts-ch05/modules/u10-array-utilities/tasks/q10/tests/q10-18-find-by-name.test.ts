// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { findByName, type Student, scoreLabel } from "../src/q10-18-find-by-name";
test("問18 findByName", () => {
  const list = [
    { name: "山田", grade: 1, score: 80 },
    { name: "佐藤", grade: 2, score: 95 },
  ];
  expect(findByName(list, "佐藤")?.score).toBe(95);
  expect(findByName(list, "鈴木")).toBeUndefined();
  expectTypeOf(findByName).parameters.toEqualTypeOf<[readonly Student[], string]>();
  expectTypeOf(findByName).returns.toEqualTypeOf<Student | undefined>();
});

test("scoreLabel の確認", () => {
  expect(
    scoreLabel(
      Object.freeze([
        { name: "空", grade: 1, score: 60 },
        { name: "海", grade: 2, score: 90 },
        { name: "山", grade: 1, score: 90 },
      ]),
      " 空 ",
      61,
    ),
  ).toBe("空：60点（不合格）");
  expect(scoreLabel([{ name: "星", grade: 2, score: 0 }], "星", 0)).toBe("星：0点（合格）");
  expect(
    scoreLabel(
      [
        { name: "空", grade: 1, score: 60 },
        { name: "海", grade: 2, score: 90 },
        { name: "山", grade: 1, score: 90 },
      ],
      "海",
    ),
  ).toBe("海：90点");
  expect(scoreLabel([], "空")).toBe("未登録");
  expectTypeOf(scoreLabel).toEqualTypeOf<
    (students: readonly Student[], name: string, border?: number) => string
  >();
});
