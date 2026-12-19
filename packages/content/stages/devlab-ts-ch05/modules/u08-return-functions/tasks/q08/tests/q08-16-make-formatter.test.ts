// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { makeFormatter, runningLabel } from "../src/q08-16-make-formatter";
test("問16 makeFormatter", () => {
  expect(makeFormatter("kg")(3)).toBe("3kg");
  expectTypeOf(makeFormatter).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(makeFormatter).returns.toEqualTypeOf<(n: number) => string>();
});

test("runningLabel の確認", () => {
  expectTypeOf(runningLabel).toEqualTypeOf<
    (unit: string, start?: number) => (delta: number) => string
  >();
  const a = runningLabel("kg", 4);
  const b = runningLabel("個");
  expect(a(2)).toBe("6kg");
  expect(b(0)).toBe("0個");
  expect(a(-5)).toBe("1kg");
  expect(b(3)).toBe("3個");
});
