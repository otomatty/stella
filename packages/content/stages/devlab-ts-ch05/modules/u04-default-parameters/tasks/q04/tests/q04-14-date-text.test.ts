// このファイルは書き換えないでください
import source from "../src/q04-14-date-text.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { dateText } from "../src/q04-14-date-text";
test("問14 dateText", () => {
  expect(dateText(2026)).toBe("2026-01-01");
  expect(dateText(2026, 12, 4)).toBe("2026-12-04");
  expectTypeOf(dateText).parameters.toEqualTypeOf<[number, number?, number?]>();
  expectTypeOf(dateText).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(dateText(2025, undefined, 9)).toBe("2025-01-09");
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "dateText").params.filter((p) => p.type === "AssignmentPattern").length,
  ).toBe(2);
});
