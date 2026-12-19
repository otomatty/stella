// このファイルは書き換えないでください
import source from "../src/q04-13-trim-zeros.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { trimZeros, matchesCode } from "../src/q04-13-trim-zeros";
test("問13 trimZeros", () => {
  expect(trimZeros("00120")).toBe("120");
  expect(trimZeros("000")).toBe("0");
  expect(trimZeros("5")).toBe("5");
  expectTypeOf(trimZeros).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(trimZeros).returns.toEqualTypeOf<string>();
});

test("matchesCode の確認", () => {
  expect(matchesCode(" 0012 ", "12")).toBe(true);
  expect(matchesCode("000", "0")).toBe(true);
  expect(matchesCode("", "")).toBe(false);
  expect(matchesCode("9x", "9x")).toBe(false);
  expect(matchesCode("9007199254740992", "9007199254740993")).toBe(false);
  expectTypeOf(matchesCode).toEqualTypeOf<(a: string, b: string) => boolean>();
});

test("指定した繰り返しと中断方法を使う", () => {
  expect(
    nodes(declaration(source, "trimZeros").body, "WhileStatement").length,
    "trimZeros",
  ).toBeGreaterThan(0);
});
