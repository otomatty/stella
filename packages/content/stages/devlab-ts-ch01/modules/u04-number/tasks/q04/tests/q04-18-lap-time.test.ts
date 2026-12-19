// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { lapTime } from "../src/q04-18-lap-time";
test("問18 lapTime", () => {
  expect(lapTime(72.34)).toBe("1分12.3秒");
  expect(lapTime(59.96)).toBe("1分0.0秒");
  expect(lapTime(0)).toBe("0分0.0秒");
  expect(() => lapTime(-0.1)).toThrow(Error);
  expect(() => lapTime(Infinity)).toThrow(Error);
  expectTypeOf(lapTime).toEqualTypeOf<(seconds: number) => string>();
});
