// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { windLevel, sail } from "../src/q01-16-wind-level";
test("問16 windLevel", () => {
  expect(windLevel(4)).toBe("弱い");
  expect(windLevel(7)).toBe("やや強い");
  expect(windLevel(10)).toBe("強い");
  expectTypeOf(windLevel).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(windLevel).returns.toEqualTypeOf<"弱い" | "やや強い" | "強い">();
});

test("sail の確認", () => {
  expect(sail(null, true)).toBe("欠測");
  expect(sail(5, false)).toBe("注意");
  expect(sail(10, false)).toBe("中止");
  expect(sail(0, true)).toBe("中止");
  expect(sail(0, false)).toBe("出航");
  expect(sail(-1, false)).toBe("欠測");
  expectTypeOf(sail).toEqualTypeOf<
    (speed: number | null, raining: boolean) => "欠測" | "中止" | "注意" | "出航"
  >();
});
