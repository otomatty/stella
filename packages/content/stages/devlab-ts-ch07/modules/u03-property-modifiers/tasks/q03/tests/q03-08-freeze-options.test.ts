// このファイルは書き換えないでください
import source from "../src/q03-08-freeze-options.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { freezeOptions, type Options } from "../src/q03-08-freeze-options";
test("問8 freezeOptions", () => {
  const frozen = freezeOptions({ size: 12, color: "red", bold: false });
  expect(Object.isFrozen(frozen)).toBe(true);
  expect(() => {
    // @ts-expect-error 読み取り専用なので代入できない
    frozen.size = 1;
  }).toThrow(TypeError);
  expectTypeOf(freezeOptions).parameters.toEqualTypeOf<[Options]>();
  expectTypeOf(freezeOptions).returns.toEqualTypeOf<Readonly<Options>>();
});

test("境界と組み合わせ", () => {
  const x = { size: 12, color: "red", bold: true };
  const copy = freezeOptions(x);
  expect(copy).not.toBe(x);
  expect(Object.isFrozen(x)).toBe(false);
  x.size = 8;
  expect(copy.size).toBe(12);
});

test("指定された型の作り方を確認する", () => {
  const tagsfreezeOptions = typeOperators(source, "freezeOptions");
  expect(tagsfreezeOptions, "freezeOptions").toContain("Readonly");
});
