// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { resetTimer, type Timer, stopAndRead } from "../src/q08-12-reset-timer";
test("問12 resetTimer", () => {
  expect(resetTimer({ state: "paused", elapsed: 300 })).toEqual({ state: "idle" });
  expect(resetTimer({ state: "running", startedAt: 5 })).toEqual({ state: "idle" });
  expectTypeOf(resetTimer).parameters.toEqualTypeOf<[Timer]>();
  expectTypeOf(resetTimer).returns.toEqualTypeOf<Timer>();
});

test("状態を変更する場合と元のオブジェクトを返す場合", () => {
  const before = Object.freeze({ state: "running", startedAt: 0 });
  const unchanged = Object.freeze({ state: "idle" });
  expect(resetTimer(unchanged)).toBe(unchanged);
  expect(resetTimer(before)).toStrictEqual({ state: "idle" });
});

test("stopAndRead の確認", () => {
  expect(stopAndRead({ state: "running", startedAt: 20 }, 75)).toStrictEqual([
    { state: "idle" },
    55,
  ]);
  expect(stopAndRead({ state: "paused", elapsed: 40 }, 75)).toStrictEqual([{ state: "idle" }, 40]);
  expect(stopAndRead({ state: "idle" }, 15)).toStrictEqual([{ state: "idle" }, 0]);
  expectTypeOf(stopAndRead).toEqualTypeOf<(timer: Timer, now: number) => [Timer, number]>();
});
