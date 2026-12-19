// このファイルは書き換えないでください
import source from "../src/q07-17-size-px.ts?raw";
import { constLiteral } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { SIZE_PX, sizePx, layoutSize } from "../src/q07-17-size-px";
test("問17 sizePx", () => {
  expectTypeOf<typeof SIZE_PX>().toEqualTypeOf<{
    readonly S: 12;
    readonly M: 16;
    readonly L: 20;
  }>();
  expect(sizePx("L")).toBe(20);
  expectTypeOf(sizePx).parameters.toEqualTypeOf<["S" | "M" | "L"]>();
  expectTypeOf(sizePx).returns.toEqualTypeOf<number>();
});

test("layoutSize の確認", () => {
  expect(
    layoutSize(
      [
        { size: "S", count: 2 },
        { size: "L", count: 1 },
      ],
      3,
    ),
  ).toBe(50);
  expect(layoutSize([{ size: "M", count: 0 }], 4)).toBe(0);
  expect(layoutSize([{ size: "M", count: 1 }], 4)).toBe(16);
  expectTypeOf(layoutSize).toEqualTypeOf<
    (items: readonly ({ size: "S" | "M" | "L" } & { count: number })[], gap: number) => number
  >();
});

test("指定の定数を as const で宣言する", () => {
  expect(constLiteral(source, "SIZE_PX")).toBe(true);
});
