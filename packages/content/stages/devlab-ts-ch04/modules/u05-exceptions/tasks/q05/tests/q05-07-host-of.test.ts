// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { hostOf, hostList } from "../src/q05-07-host-of";
test("問7 hostOf", () => {
  expect(hostOf("https://example.com/path")).toBe("example.com");
  expect(hostOf("not a url")).toBe("");
  expectTypeOf(hostOf).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(hostOf).returns.toEqualTypeOf<string>();
});

test("hostList の確認", () => {
  expect(
    hostList(["https://EXAMPLE.COM/a", "bad", "https://example.com/b", "https://example.org"]),
  ).toStrictEqual(["example.com", "example.org"]);
  expect(hostList(["?"])).toStrictEqual([]);
  expectTypeOf(hostList).toEqualTypeOf<(inputs: readonly string[]) => string[]>();
});
