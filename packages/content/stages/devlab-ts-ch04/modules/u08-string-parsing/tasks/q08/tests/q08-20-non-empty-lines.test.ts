// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { nonEmptyLines, runLines } from "../src/q08-20-non-empty-lines";
test("問20 nonEmptyLines", () => {
  expect(nonEmptyLines("a\n\n b \n")).toEqual(["a", "b"]);
  expect(nonEmptyLines("")).toEqual([]);
  expectTypeOf(nonEmptyLines).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(nonEmptyLines).returns.toEqualTypeOf<string[]>();
});

test("runLines の確認", () => {
  expect(runLines(" ADD  4\n\nsub -2\nend\nadd 9")).toStrictEqual({ result: 6, errors: [] });
  expect(runLines(" bad 1 \nadd 1.2\nsub 2 4\nadd -1")).toStrictEqual({
    result: -1,
    errors: ["bad 1", "add 1.2", "sub 2 4"],
  });
  expect(runLines("end 1\r\nADD 2\nEND")).toStrictEqual({ result: 2, errors: ["end 1"] });
  expect(runLines("  ")).toStrictEqual({ result: 0, errors: [] });
  expectTypeOf(runLines).toEqualTypeOf<(text: string) => { result: number; errors: string[] }>();
});
