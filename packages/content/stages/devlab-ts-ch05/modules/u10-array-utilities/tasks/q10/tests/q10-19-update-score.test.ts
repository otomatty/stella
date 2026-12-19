// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { updateScore, type Student, corrected } from "../src/q10-19-update-score";
test("問19 updateScore", () => {
  const list = [
    { name: "山田", grade: 1, score: 80 },
    { name: "佐藤", grade: 2, score: 95 },
  ];
  const updated = updateScore(list, "山田", 90);
  expect(updated.map((s) => s.score)).toEqual([90, 95]);
  expect(list[0]?.score).toBe(80);
  expectTypeOf(updateScore).parameters.toEqualTypeOf<[readonly Student[], string, number]>();
  expectTypeOf(updateScore).returns.toEqualTypeOf<Student[]>();
});

test("corrected の確認", () => {
  expect(() => corrected([], { name: "A", score: -1 }, [])).toThrow(Error);
  expect(() => corrected([], { name: "A", score: 1.5 }, [])).toThrow(Error);

  expectTypeOf(corrected).toEqualTypeOf<
    (
      students: readonly Student[],
      correction: { name: string; score: number },
      log: string[],
    ) => Student[]
  >();
  const old = Object.freeze([
    Object.freeze({ name: "空", grade: 1, score: 60 }),
    Object.freeze({ ...{ name: "空", grade: 1, score: 60 }, grade: 2 }),
  ]);
  const log: string[] = [];
  expect(corrected(old, { name: "空", score: 0 }, log).map((s) => s.score)).toStrictEqual([0, 0]);
  expect(corrected(old, { name: "月", score: 50 }, log)).not.toBe(old);
  expect(log).toStrictEqual(["空: 2件", "未登録"]);
  expect(old[0]?.score).toBe(60);
});
