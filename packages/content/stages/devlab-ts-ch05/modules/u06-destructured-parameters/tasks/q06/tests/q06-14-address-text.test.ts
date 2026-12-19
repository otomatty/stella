// このファイルは書き換えないでください
import source from "../src/q06-14-address-text.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { addressText, mailLabel } from "../src/q06-14-address-text";
test("問14 addressText", () => {
  expect(addressText({ pref: "東京都", city: "渋谷区" })).toBe("東京都渋谷区");
  expect(addressText({ pref: "東京都", city: "渋谷区", line: "1-1" })).toBe("東京都渋谷区1-1");
  expectTypeOf(addressText).parameters.toEqualTypeOf<
    [{ pref: string; city: string; line?: string }]
  >();
  expectTypeOf(addressText).returns.toEqualTypeOf<string>();
});

test("mailLabel の確認", () => {
  expect(mailLabel({ name: " 部長 ", address: { pref: "東京都", city: "北区" } })).toBe(
    "東京都北区\n部長様",
  );
  expect(
    mailLabel({ name: "総務", address: { pref: "大阪府", city: "堺市", line: "2番" } }, "御中"),
  ).toBe("大阪府堺市2番\n総務御中");
  expect(mailLabel({ name: "A", address: { pref: "A", city: "B" } }, "")).toBe("AB\nA");

  expectTypeOf(mailLabel).toEqualTypeOf<
    (
      recipient: { name: string; address: { pref: string; city: string; line?: string } },
      honorific?: string,
    ) => string
  >();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "addressText").params.filter((p) => p.type === "ObjectPattern").length,
  ).toBeGreaterThanOrEqual(1);
});
