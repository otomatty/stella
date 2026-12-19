// このファイルは書き換えないでください
import source from "../src/q04-15-countdown.ts?raw";
import { concrete } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { Timer, Countdown, within } from "../src/q04-15-countdown";

test("問15 Countdown", () => {
  expect(new Timer(60).label()).toBe("60秒");
  expect(new Countdown(60).label()).toBe("残り60秒");
});

test("within の確認", () => {
  expect(
    within(Object.freeze([new Timer(20), new Countdown(20), new Timer(21), new Countdown(0)]), 20),
  ).toStrictEqual(["残り0秒", "20秒", "残り20秒"]);
  expect(within([new Timer(1)], 0)).toStrictEqual([]);
  expect(within([], 10)).toStrictEqual([]);
  expectTypeOf(within).toEqualTypeOf<(timers: readonly Timer[], limit: number) => string[]>();
});

test("親クラスを継承する宣言", () => {
  expect(concrete(source, "Countdown").parent).toBe("Timer");
});
