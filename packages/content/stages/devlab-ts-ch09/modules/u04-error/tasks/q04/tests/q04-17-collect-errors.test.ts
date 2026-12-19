// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { collectErrors, failureGroups } from "../src/q04-17-collect-errors";
// Error でないものを投げる関数
const throwText = (): number => {
  // eslint-disable-next-line @typescript-eslint/only-throw-error -- Error でないものが投げられる場合を作る
  throw "文字列";
};
test("問17 collectErrors", () => {
  const fns = [
    () => undefined,
    () => {
      throw new Error("a");
    },
    () => {
      throwText();
    },
    () => {
      throw new TypeError("b");
    },
  ];
  expect(collectErrors(fns)).toEqual(["a", "不明なエラー", "b"]);
  expectTypeOf(collectErrors).parameters.toEqualTypeOf<[(() => void)[]]>();
  expectTypeOf(collectErrors).returns.toEqualTypeOf<string[]>();
});

test("failureGroups の確認", () => {
  expectTypeOf(failureGroups).toEqualTypeOf<
    (groups: ReadonlyMap<string, (() => void)[]>) => Map<string, string[]>
  >();
  const trace: number[] = [];
  const bad = (): void => {
    trace.push(1);
    throw new Error("x");
  };
  const good = (): void => {
    trace.push(2);
  };
  const jobs = new Map<string, (() => void)[]>([
    ["a", [bad, good, bad]],
    ["b", [good]],
  ]);
  expect([...failureGroups(jobs)]).toStrictEqual([["a", ["x"]]]);
  expect(trace).toStrictEqual([1, 2, 1, 2]);
  expect(failureGroups(new Map()).size).toBe(0);
  expect(collectErrors([])).toStrictEqual([]);
});
