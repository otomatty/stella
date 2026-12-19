// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { sameIgnoringCase, emailForDomain } from "../src/q05-20-same-ignoring-case";
test("問20 sameIgnoringCase", () => {
  expect(sameIgnoringCase("Agora", "AGORA")).toBe(true);
  expect(sameIgnoringCase("Agora", "Agola")).toBe(false);
  expectTypeOf(sameIgnoringCase).parameters.toEqualTypeOf<[string, string]>();
  expectTypeOf(sameIgnoringCase).returns.toEqualTypeOf<boolean>();
});

test("どちらの引数にも大小が混じる", () => {
  expect(sameIgnoringCase("AGORA", "agora")).toBe(true);
  expect(sameIgnoringCase("aBc", "AbC")).toBe(true);
});

test("emailForDomain の確認", () => {
  expect(emailForDomain(" Aya@LAB.JP ", "lab.jp")).toBe("A***@lab.jp");
  expect(emailForDomain("x@lab.jp", "LAB.JP")).toBe("x***@lab.jp");
  expect(emailForDomain("@lab.jp", "lab.jp")).toBeUndefined();
  expect(emailForDomain("x@y@lab.jp", "lab.jp")).toBeUndefined();
  expect(emailForDomain("a@x", "other")).toBeUndefined();
  expect(emailForDomain("x@", "")).toBeUndefined();
  expectTypeOf(emailForDomain).toEqualTypeOf<
    (address: string, domain: string) => string | undefined
  >();
});
