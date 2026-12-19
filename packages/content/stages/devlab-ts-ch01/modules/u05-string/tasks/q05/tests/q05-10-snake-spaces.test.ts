// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { snakeSpaces, keyFromName } from "../src/q05-10-snake-spaces";
test("問10 snakeSpaces", () => {
  expect(snakeSpaces("a b c")).toBe("a_b_c");
  expect(snakeSpaces("abc")).toBe("abc");
  expectTypeOf(snakeSpaces).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(snakeSpaces).returns.toEqualTypeOf<string>();
});

test("連続する半角スペースと全角スペース", () => {
  expect(snakeSpaces(" a  b　c")).toBe("_a__b　c");
  expect(snakeSpaces("\tx y")).toBe("\tx_y");
});

test("keyFromName の確認", () => {
  expect(keyFromName(" New  PAGE ")).toBe("new__page");
  expect(keyFromName(" A ")).toBe("a");
  expect(keyFromName("   ")).toBe("");
  expectTypeOf(keyFromName).toEqualTypeOf<(name: string) => string>();
});
