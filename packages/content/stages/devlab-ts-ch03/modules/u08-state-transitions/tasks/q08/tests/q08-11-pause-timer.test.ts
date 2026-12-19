// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { pauseTimer, type Timer, safePause } from "../src/q08-11-pause-timer";
test("問11 pauseTimer", () => {
  expect(pauseTimer({ state: "running", startedAt: 1000 }, 1500)).toEqual({
    state: "paused",
    elapsed: 500,
  });
  expect(pauseTimer({ state: "idle" }, 1500)).toEqual({ state: "idle" });
  expectTypeOf(pauseTimer).parameters.toEqualTypeOf<[Timer, number]>();
  expectTypeOf(pauseTimer).returns.toEqualTypeOf<Timer>();
});

test("safePause の確認", () => {
  expect(safePause({ state: "running", startedAt: 5 }, 5)).toStrictEqual({
    ok: true,
    timer: { state: "paused", elapsed: 0 },
  });
  expect(safePause({ state: "running", startedAt: 3 }, 2)).toStrictEqual({
    ok: false,
    error: "時刻エラー",
  });
  expect(safePause({ state: "idle" }, 5)).toStrictEqual({ ok: false, error: "停止中" });
  expectTypeOf(safePause).toEqualTypeOf<
    (timer: Timer, now: number) => { ok: true; timer: Timer } | { ok: false; error: string }
  >();
});
