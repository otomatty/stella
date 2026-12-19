// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { dateText } from "../src/q06-08-date-text";
test("問8 dateText", () => {
  expect(dateText(new Date("2026-12-01T09:00:00Z"))).toBe("2026-12-01");
  expect(dateText("2026-12-01")).toBe("日付ではありません");
  expectTypeOf(dateText).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(dateText).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(dateText(new Date(NaN))).toBe("日付ではありません");
  expect(dateText(new Date("2026-01-01T00:30:00+09:00"))).toBe("2025-12-31");
});
