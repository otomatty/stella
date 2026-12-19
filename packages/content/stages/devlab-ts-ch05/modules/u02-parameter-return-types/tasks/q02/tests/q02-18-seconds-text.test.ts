// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { secondsText, timeLog } from "../src/q02-18-seconds-text";
test("問18 secondsText", () => {
  expect(secondsText(1500)).toBe("1.5秒");
  expect(secondsText(200)).toBe("0.2秒");
  expectTypeOf(secondsText).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(secondsText).returns.toEqualTypeOf<string>();
});

test("timeLog の確認", () => {
  expect(timeLog([], [0])).toBe(1);
  expect(timeLog([], [-1])).toBe(0);
  expectTypeOf(timeLog).toEqualTypeOf<(lines: string[], values: readonly number[]) => number>();
  const log = ["先"];
  expect(timeLog(log, [1200, 0, -1, 400, Infinity])).toBe(3);
  expect(timeLog(log, [NaN])).toBe(0);
  expect(log).toStrictEqual(["先", "1.6秒", "記録なし"]);
});
