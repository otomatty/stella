// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { atLeast, type Result, firstBelow } from "../src/q05-17-at-least";
test("問17 atLeast", () => {
  expect(atLeast({ ok: true, value: 3 }, 5)).toEqual({ ok: false, error: "5未満です" });
  expect(atLeast({ ok: true, value: 7 }, 5)).toEqual({ ok: true, value: 7 });
  expect(atLeast({ ok: false, error: "x" }, 5)).toEqual({ ok: false, error: "x" });
  expectTypeOf(atLeast).parameters.toEqualTypeOf<[Result, number]>();
  expectTypeOf(atLeast).returns.toEqualTypeOf<Result>();
});

test("firstBelow の確認", () => {
  expect(
    firstBelow(
      [
        { ok: true, value: 5 },
        { ok: true, value: 4 },
        { ok: false, error: "x" },
      ],
      5,
    ),
  ).toBe("5未満です");
  expect(
    firstBelow(
      [
        { ok: false, error: "a" },
        { ok: true, value: 0 },
      ],
      2,
    ),
  ).toBe("a");
  expect(firstBelow([{ ok: true, value: 0 }], 0)).toBeUndefined();
  expect(firstBelow([], 4)).toBeUndefined();
  expectTypeOf(firstBelow).toEqualTypeOf<
    (items: readonly Result[], min: number) => string | undefined
  >();
});
