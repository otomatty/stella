// このファイルは書き換えないでください
import source from "../src/q04-17-percentage.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { percentage, completionText } from "../src/q04-17-percentage";
test("問17 percentage", () => {
  expect(percentage(25)).toBe(25);
  expect(percentage(25, 200)).toBe(13);
  expectTypeOf(percentage).parameters.toEqualTypeOf<[number, number?]>();
  expectTypeOf(percentage).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(() => percentage(0, 0)).toThrow(Error);
  expect(() => percentage(2, -1)).toThrow(Error);
});

test("completionText の確認", () => {
  expect(completionText(4, 3)).toBe("100%");
  expect(completionText(110, undefined, false)).toBe("110%");
  expect(completionText(1, 3)).toBe("33%");
  expect(() => completionText(1, 0)).toThrow(Error);

  expectTypeOf(completionText).toEqualTypeOf<
    (done: number, total?: number, cap?: boolean) => string
  >();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "percentage").params.filter((p) => p.type === "AssignmentPattern").length,
  ).toBe(1);
});
