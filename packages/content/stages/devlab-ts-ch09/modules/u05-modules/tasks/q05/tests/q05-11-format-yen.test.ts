// このファイルは書き換えないでください
import source from "../src/q05-11-format-yen.ts?raw";
import { bindings } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { formatYen, totalLabel } from "../src/q05-11-format-yen";
test("問11 formatYen", async () => {
  const lib = await import("../src/shared/q05-modules.lib");
  expect(formatYen).toBe(lib.formatYen);
});

test("totalLabel の確認", () => {
  expect(totalLabel([990, 50])).toBe("1,040円");
  expect(totalLabel([])).toBe("0円");
  expectTypeOf(totalLabel).toEqualTypeOf<(prices: readonly number[]) => string>();
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of ["reexport formatYen formatYen", "import formatYen yen"]) {
    expect(actual, key).toContain(key);
  }
});
