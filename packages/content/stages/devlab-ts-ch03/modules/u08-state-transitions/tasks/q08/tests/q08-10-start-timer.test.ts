// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { startTimer, type Timer } from "../src/q08-10-start-timer";
test("問10 startTimer", () => {
  expect(startTimer({ state: "idle" }, 1000)).toEqual({ state: "running", startedAt: 1000 });
  expect(startTimer({ state: "paused", elapsed: 300 }, 1000)).toEqual({
    state: "running",
    startedAt: 700,
  });
  expect(startTimer({ state: "running", startedAt: 5 }, 1000)).toEqual({
    state: "running",
    startedAt: 5,
  });
  expectTypeOf(startTimer).parameters.toEqualTypeOf<[Timer, number]>();
  expectTypeOf(startTimer).returns.toEqualTypeOf<Timer>();
});

test("状態を変更する場合と元のオブジェクトを返す場合", () => {
  const before = Object.freeze({ state: "paused", elapsed: 0 });
  const unchanged = Object.freeze({ state: "running", startedAt: 1 });
  expect(startTimer(unchanged, 7)).toBe(unchanged);
  expect(startTimer(before, 7)).toStrictEqual({ state: "running", startedAt: 7 });
});
