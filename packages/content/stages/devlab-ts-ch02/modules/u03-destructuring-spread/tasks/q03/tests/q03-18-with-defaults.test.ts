// このファイルは書き換えないでください
import source from "../src/q03-18-with-defaults.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { withDefaults, theme } from "../src/q03-18-with-defaults";
test("問18 withDefaults", () => {
  expect(withDefaults({ color: "red" })).toEqual({ size: 10, color: "red" });
  expect(withDefaults({})).toEqual({ size: 10, color: "black" });
  expect(withDefaults({ size: 20, color: "blue" })).toEqual({ size: 20, color: "blue" });
  expectTypeOf(withDefaults).parameters.toEqualTypeOf<[{ size?: number; color?: string }]>();
  expectTypeOf(withDefaults).returns.toEqualTypeOf<{ size: number; color: string }>();
});

test("境界と組み合わせ", () => {
  expect(withDefaults({ size: 0, color: "" })).toStrictEqual({ size: 0, color: "" });
});

test("theme の確認", () => {
  expect(theme({}, {})).toStrictEqual({ size: 10, color: "black" });
  expect(theme({ size: 12, color: " RED " }, { size: 0 })).toStrictEqual({ size: 8, color: "red" });
  expect(
    theme(Object.freeze({ size: 22, color: "red" }), Object.freeze({ size: 44, color: " " })),
  ).toStrictEqual({ size: 32, color: "black" });
  expectTypeOf(theme).toEqualTypeOf<
    (
      base: { size?: number; color?: string },
      patch: { size?: number; color?: string },
    ) => { size: number; color: string }
  >();
});

test("スプレッド構文で新しいオブジェクトを作る", () => {
  const fn = declaration(source, "withDefaults");
  expect(nodes(fn.body, "SpreadElement").length).toBeGreaterThan(0);
});
