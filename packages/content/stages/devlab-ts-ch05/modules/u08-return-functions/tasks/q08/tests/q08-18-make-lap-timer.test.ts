// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { makeLapTimer, lapLog } from "../src/q08-18-make-lap-timer";
test("問18 makeLapTimer", () => {
  const lap = makeLapTimer();
  expect(lap(1000)).toBe(1000);
  expect(lap(1500)).toBe(500);
  expect(lap(1600)).toBe(100);
  expectTypeOf(makeLapTimer).parameters.toEqualTypeOf<[]>();
  expectTypeOf(makeLapTimer).returns.toEqualTypeOf<(t: number) => number>();
});

test("lapLog の確認", () => {
  expectTypeOf(lapLog).toEqualTypeOf<
    (settings: { unit?: string; min?: number }) => (t: number) => string[]
  >();
  const a = lapLog({ unit: "秒", min: 3 });
  const b = lapLog({});
  const first = a(5);
  expect(a(6)).toStrictEqual(["5秒"]);
  expect(a(9)).toStrictEqual(["5秒", "3秒"]);
  expect(b(0)).toStrictEqual(["0ms"]);
  first.push("変更");
  expect(a(13)).toStrictEqual(["5秒", "3秒", "4秒"]);
});
