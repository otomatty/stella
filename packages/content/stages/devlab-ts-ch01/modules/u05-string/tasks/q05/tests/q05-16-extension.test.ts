// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { extension, isPreview } from "../src/q05-16-extension";
test("問16 extension", () => {
  expect(extension("photo.jpeg")).toBe("jpeg");
  expect(extension("archive.tar.gz")).toBe("gz");
  expect(extension("README")).toBe("");
  expectTypeOf(extension).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(extension).returns.toEqualTypeOf<string>();
});

test("isPreview の確認", () => {
  expect(isPreview(" logo.v2.PNG ")).toBe(true);
  expect(isPreview(".jpg")).toBe(false);
  expect(isPreview("x.png.txt")).toBe(false);
  expect(isPreview("x.JpG")).toBe(true);
  expect(isPreview("png")).toBe(false);
  expectTypeOf(isPreview).toEqualTypeOf<(fileName: string) => boolean>();
});
