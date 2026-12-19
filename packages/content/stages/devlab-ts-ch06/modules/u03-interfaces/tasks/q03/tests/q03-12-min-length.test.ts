// このファイルは書き換えないでください
import source from "../src/q03-12-min-length.ts?raw";
import { contract, concrete } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { type Validator, MinLength, validInputs } from "../src/q03-12-min-length";

test("問12 MinLength", () => {
  const v: Validator = new MinLength(3);
  expect(v.validate("ab")).toBe(false);
  expect(v.validate("abc")).toBe(true);
});

test("validInputs の確認", () => {
  expect(
    validInputs(
      [new MinLength(2), { validate: (v) => v.startsWith("a") }],
      ["b", "ab", "abc", "bc"],
    ),
  ).toStrictEqual(["ab", "abc"]);
  expect(validInputs([], ["", "z"])).toStrictEqual(["", "z"]);
  expectTypeOf(validInputs).toEqualTypeOf<
    (rules: readonly Validator[], values: readonly string[]) => string[]
  >();
  let calls = 0;
  expect(
    validInputs(
      [
        new MinLength(2),
        {
          validate: () => {
            calls++;
            return true;
          },
        },
      ],
      ["x", "aa"],
    ),
  ).toStrictEqual(["aa"]);
  expect(calls).toBe(1);
});

test("interface と実装・継承の宣言", () => {
  expect(contract(source, "Validator")).toBe(true);
  expect(concrete(source, "MinLength").interfaces).toContain("Validator");
});
