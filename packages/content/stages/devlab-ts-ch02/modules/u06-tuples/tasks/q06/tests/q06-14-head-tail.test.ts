// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { headTail, nextTask } from "../src/q06-14-head-tail";
test("問14 headTail", () => {
  expect(headTail(["a", "b", "c"])).toEqual(["a", ["b", "c"]]);
  expect(headTail([])).toEqual([undefined, []]);
  expectTypeOf(headTail).parameters.toEqualTypeOf<[readonly string[]]>();
  expectTypeOf(headTail).returns.toEqualTypeOf<[string | undefined, string[]]>();
});

test("先頭が空文字の場合でも残す", () => {
  expect(headTail(Object.freeze(["", "b"]))).toStrictEqual(["", ["b"]]);
  expect(headTail(["一"])).toStrictEqual(["一", []]);
});

test("nextTask の確認", () => {
  expect(nextTask([" ", " 読む ", "書く", ""])).toStrictEqual(["読む", ["書く"]]);
  expect(nextTask(Object.freeze(["x"]))).toStrictEqual(["x", []]);
  expect(nextTask(["   "])).toStrictEqual([undefined, []]);
  expectTypeOf(nextTask).toEqualTypeOf<
    (tasks: readonly string[]) => [string | undefined, string[]]
  >();
});
