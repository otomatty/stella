// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { clockText, meetingLabel } from "../src/q05-17-clock-text";
test("問17 clockText", () => {
  expect(clockText(9, 5)).toBe("09:05");
  expect(clockText(23, 59)).toBe("23:59");
  expectTypeOf(clockText).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(clockText).returns.toEqualTypeOf<string>();
});

test("meetingLabel の確認", () => {
  expect(meetingLabel(" 朝会 ", 9, 5)).toBe("09:05 朝会");
  expect(meetingLabel(" ", 23, 59)).toBe("23:59 無題");
  expect(meetingLabel("本番", 0, 0)).toBe("00:00 本番");
  expect(meetingLabel("a", 24, 0)).toBe("時刻エラー");
  expect(meetingLabel("b", 12, 60)).toBe("時刻エラー");
  expectTypeOf(meetingLabel).toEqualTypeOf<
    (title: string, hour: number, minute: number) => string
  >();
});

test("境界と組み合わせ", () => {
  expect(meetingLabel("A", NaN, 30)).toBe("時刻エラー");
  expect(meetingLabel("B", 1, 3.5)).toBe("時刻エラー");
});
