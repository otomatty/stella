// このファイルは書き換えないでください
import source from "../src/q07-08-size-label.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { sizeLabel, orderSize } from "../src/q07-08-size-label";
test("問8 sizeLabel", () => {
  expect(sizeLabel("S")).toBe("小");
  expect(sizeLabel("M")).toBe("中");
  expect(sizeLabel("L")).toBe("大");
  expectTypeOf(sizeLabel).parameters.toEqualTypeOf<["S" | "M" | "L"]>();
  expectTypeOf(sizeLabel).returns.toEqualTypeOf<"小" | "中" | "大">();
});

test("orderSize の確認", () => {
  expect(orderSize("M", 3)).toBe("中 3個");
  expect(orderSize("L", 0)).toBe("注文なし");
  expect(orderSize("S", 1)).toBe("小 1個");
  expectTypeOf(orderSize).toEqualTypeOf<(size: "S" | "M" | "L", count: number) => string>();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["sizeLabel", "orderSize"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeTruthy();
    expect(
      fn.params.every(
        (p) =>
          p.type === "Identifier" && p.typeAnnotation !== null && p.typeAnnotation !== undefined,
      ),
      name,
    ).toBe(true);
  }
});
