// このファイルは書き換えないでください
import source from "../src/q07-17-compare.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { compare, trend } from "../src/q07-17-compare";
test("問17 compare", () => {
  expect(compare(2, 5)).toBe(-1);
  expect(compare(5, 5)).toBe(0);
  expect(compare(9, 5)).toBe(1);
  expectTypeOf(compare).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(compare).returns.toEqualTypeOf<-1 | 0 | 1>();
});

test("trend の確認", () => {
  expect(trend(3.21, 3.24)).toBe("同じ");
  expect(trend(2.15, 2.11)).toBe("下降");
  expect(trend(1.24, 1.25)).toBe("上昇");
  expect(trend(NaN, 5)).toBe("計測不可");
  expect(trend(10, Infinity)).toBe("計測不可");
  expectTypeOf(trend).toEqualTypeOf<
    (before: number, after: number) => "上昇" | "同じ" | "下降" | "計測不可"
  >();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["compare", "trend"]) {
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
