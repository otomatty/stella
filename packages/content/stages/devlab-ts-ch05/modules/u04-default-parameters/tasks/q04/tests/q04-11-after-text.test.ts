// このファイルは書き換えないでください
import source from "../src/q04-11-after-text.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { afterText, schedule } from "../src/q04-11-after-text";
test("問11 afterText", () => {
  expect(afterText()).toBe("1秒後");
  expect(afterText(30)).toBe("30秒後");
  expectTypeOf(afterText).parameters.toEqualTypeOf<[number?]>();
  expectTypeOf(afterText).returns.toEqualTypeOf<string>();
});

test("schedule の確認", () => {
  expect(schedule([0, 1, 2])).toStrictEqual(["開始: 0秒後", "開始: 1秒後", "開始: 3秒後"]);
  expect(schedule([5], "再開")).toStrictEqual(["再開: 5秒後"]);
  expect(schedule([])).toStrictEqual([]);

  expectTypeOf(schedule).toEqualTypeOf<(delays: readonly number[], prefix?: string) => string[]>();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "afterText").params.filter((p) => p.type === "AssignmentPattern").length,
  ).toBe(1);
});
