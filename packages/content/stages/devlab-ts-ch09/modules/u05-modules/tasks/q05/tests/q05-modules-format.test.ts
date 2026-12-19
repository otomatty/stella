import source from "../src/q05-modules-format.ts?raw";
import { bindings } from "./syntax";
import { expectTypeOf, describe, expect, test } from "vitest";
import formatYen from "../src/q05-modules-format";

describe("q05-modules-format.ts", () => {
  test("formatYen はデフォルト export", () => {
    expect(formatYen(1234)).toBe("1,234円");
  });
});

import { formatDays } from "../src/q05-modules-format";

test("formatDays の確認", () => {
  expect(
    formatDays(
      new Map([
        ["2026-12-01", 0],
        ["2026-01-03", 1200],
      ]),
    ),
  ).toStrictEqual(["2026-01-03: 1,200円", "2026-12-01: 0円"]);
  expect(formatDays(new Map())).toStrictEqual([]);
  expectTypeOf(formatDays).toEqualTypeOf<(totals: ReadonlyMap<string, number>) => string[]>();
  expect(formatYen(0)).toBe("0円");
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of ["default formatYen", "export formatDays"]) {
    expect(actual, key).toContain(key);
  }
});
