// このファイルは書き換えないでください
import source from "../src/q04-12-leading-zeros.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { leadingZeros, normalizeIds } from "../src/q04-12-leading-zeros";
test("問12 leadingZeros", () => {
  expect(leadingZeros("000120")).toBe(3);
  expect(leadingZeros("120")).toBe(0);
  expect(leadingZeros("000")).toBe(3);
  expectTypeOf(leadingZeros).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(leadingZeros).returns.toEqualTypeOf<number>();
});

test("normalizeIds の確認", () => {
  expect(normalizeIds(["0012", "000", "30", "", "040"])).toStrictEqual(["12", "0", "30"]);
  expect(normalizeIds(["", "001"])).toStrictEqual([]);
  expect(normalizeIds(["0", "100", "00010"])).toStrictEqual(["0", "100", "10"]);
  expect(normalizeIds([])).toStrictEqual([]);
  expectTypeOf(normalizeIds).toEqualTypeOf<(ids: readonly string[]) => string[]>();
});

test("指定した繰り返しと中断方法を使う", () => {
  expect(
    nodes(declaration(source, "leadingZeros").body, "WhileStatement").length,
    "leadingZeros",
  ).toBeGreaterThan(0);
});
