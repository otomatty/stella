// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { labelOf, renameItem } from "../src/q02-19-label-of";
test("問19 labelOf", () => {
  expect(labelOf({ id: 7, label: "会議室A" })).toBe("会議室A");
  expect(labelOf({ id: 7 })).toBe("#7");
  expectTypeOf(labelOf).parameters.toEqualTypeOf<[{ id: number; label?: string }]>();
  expectTypeOf(labelOf).returns.toEqualTypeOf<string>();
});

test("renameItem の確認", () => {
  expect(renameItem({ id: 1, label: "旧" }, { label: " 新 " })).toStrictEqual({
    id: 1,
    label: "新",
  });
  expect(renameItem({ id: 1, label: "旧" }, { label: " " })).toStrictEqual({ id: 1 });
  expect(renameItem({ id: 2 }, {})).toStrictEqual({ id: 2 });
  expectTypeOf(renameItem).toEqualTypeOf<
    (
      item: { readonly id: number; label?: string },
      change: { label?: string },
    ) => { readonly id: number; label?: string }
  >();
  const p = Object.freeze({ id: 1, label: "A" });
  expect(renameItem(p, {})).not.toBe(p);
  expect(renameItem(p, {})).toStrictEqual(p);
  expect(labelOf(renameItem(p, { label: "" }))).toBe("#1");
});
