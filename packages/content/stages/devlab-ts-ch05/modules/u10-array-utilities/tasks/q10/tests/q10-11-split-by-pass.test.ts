// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { splitByPass, type Student, passList } from "../src/q10-11-split-by-pass";
test("問11 splitByPass", () => {
  const list = [
    { name: "山田", grade: 1, score: 80 },
    { name: "鈴木", grade: 1, score: 60 },
  ];
  const [passed, failed] = splitByPass(list, 70);
  expect(passed.map((s) => s.name)).toEqual(["山田"]);
  expect(failed.map((s) => s.name)).toEqual(["鈴木"]);
  expectTypeOf(splitByPass).parameters.toEqualTypeOf<[readonly Student[], number]>();
  expectTypeOf(splitByPass).returns.toEqualTypeOf<[Student[], Student[]]>();
});

test("passList の確認", () => {
  expect(
    passList([
      { name: "空", grade: 1, score: 60 },
      { name: "海", grade: 2, score: 90 },
      { name: "山", grade: 1, score: 90 },
    ]),
  ).toStrictEqual({ yes: ["空", "海", "山"], no: [] });
  expect(
    passList(
      Object.freeze([
        { name: "空", grade: 1, score: 60 },
        { name: "海", grade: 2, score: 90 },
        { name: "山", grade: 1, score: 90 },
      ]),
      90,
    ),
  ).toStrictEqual({ yes: ["海", "山"], no: ["空"] });
  expect(passList([], 0)).toStrictEqual({ yes: [], no: [] });

  expectTypeOf(passList).toEqualTypeOf<
    (students: readonly Student[], border?: number) => { yes: string[]; no: string[] }
  >();
});
