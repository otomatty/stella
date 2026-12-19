// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { undefinedToNull, phoneValues } from "../src/q03-17-undefined-to-null";
test("問17 undefinedToNull", () => {
  expect(undefinedToNull(undefined)).toBeNull();
  expect(undefinedToNull("a")).toBe("a");
  expectTypeOf(undefinedToNull).parameters.toEqualTypeOf<[string | undefined]>();
  expectTypeOf(undefinedToNull).returns.toEqualTypeOf<string | null>();
});

test("phoneValues の確認", () => {
  expect(phoneValues([{}, { phone: null }, { phone: " 03 " }, { phone: " " }])).toStrictEqual([
    null,
    null,
    "03",
    "",
  ]);
  expect(phoneValues([])).toStrictEqual([]);
  expect(phoneValues([{ phone: "0" }])).toStrictEqual(["0"]);
  expectTypeOf(phoneValues).toEqualTypeOf<
    (list: readonly { phone?: string | null }[]) => (string | null)[]
  >();
});
