// このファイルは書き換えないでください
import source from "../src/q07-08-entry.ts?raw";
import { constLiteral } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { ENTRY, recordOf } from "../src/q07-08-entry";
test("問8 ENTRY", () => {
  expect(ENTRY).toEqual(["key", 1]);
  expectTypeOf<typeof ENTRY>().toEqualTypeOf<readonly ["key", 1]>();
});

test("recordOf の確認", () => {
  expect(recordOf(undefined)).toStrictEqual({ key: 1 });
  expect(recordOf(0)).toStrictEqual({ key: 0 });
  expect(recordOf(4)).toStrictEqual({ key: 4 });
  expectTypeOf(recordOf).toEqualTypeOf<(count: number | undefined) => { key: number }>();
});

test("指定の定数を as const で宣言する", () => {
  expect(constLiteral(source, "ENTRY")).toBe(true);
});
