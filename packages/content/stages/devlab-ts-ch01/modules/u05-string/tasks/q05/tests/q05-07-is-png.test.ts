// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isPng } from "../src/q05-07-is-png";
test("問7 isPng", () => {
  expect(isPng("photo.png")).toBe(true);
  expect(isPng("photo.PNG")).toBe(true);
  expect(isPng("photo.jpg")).toBe(false);
  expectTypeOf(isPng).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(isPng).returns.toEqualTypeOf<boolean>();
});

test("大文字と小文字が混在する拡張子", () => {
  expect(isPng("A.PnG")).toBe(true);
  expect(isPng("A.png.bak")).toBe(false);
  expect(isPng("xpng")).toBe(false);
});
