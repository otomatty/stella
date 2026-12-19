// このファイルは書き換えないでください
import source from "../src/q01-20-seconds-to-clock.ts?raw";
import { declaration, usedConstants } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { secondsToClock, elapsedClock } from "../src/q01-20-seconds-to-clock";
test("問20 secondsToClock", () => {
  expect(secondsToClock(3723)).toBe("01:02:03");
  expect(secondsToClock(59)).toBe("00:00:59");
  expect(secondsToClock(36000)).toBe("10:00:00");
});

test("日付が変わる場合の経過時間", () => {
  expect(elapsedClock(86370, 45)).toBe("00:01:15");
  expect(elapsedClock(10, 10)).toBe("00:00:00");
  expect(elapsedClock(3, 3603)).toBe("01:00:00");
  expect(elapsedClock(0, 86399)).toBe("23:59:59");
  expectTypeOf(elapsedClock).toEqualTypeOf<(start: number, end: number) => string>();
});

test("指定された変数と処理を secondsToClock で使う", () => {
  const body = declaration(source, "secondsToClock").body;
  expect(usedConstants(body)).toBeGreaterThanOrEqual(3);
});
