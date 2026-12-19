// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { compareVersions, latestVersion } from "../src/q08-14-compare-versions";
test("問14 compareVersions", () => {
  expect(compareVersions("1.9.0", "1.10.0")).toBe(-1);
  expect(compareVersions("2.0.0", "1.99.99")).toBe(1);
  expect(compareVersions("1.2.3", "1.2.3")).toBe(0);
  expectTypeOf(compareVersions).parameters.toEqualTypeOf<[string, string]>();
  expectTypeOf(compareVersions).returns.toEqualTypeOf<-1 | 0 | 1>();
});

test("境界と組み合わせ", () => {
  expect(compareVersions("1.10.0", "1.9.9")).toBe(1);
  expect(compareVersions("2.0.0", "2.0.1")).toBe(-1);
  expect(compareVersions("01.2.3", "1.2.3")).toBe(0);
});

test("latestVersion の確認", () => {
  expect(latestVersion(["1.9.8", "1.10.0", "1.2.99"])).toBe("1.10.0");
  expect(latestVersion(Object.freeze(["02.0.0", "2.0.0"]))).toBe("02.0.0");
  expect(latestVersion([])).toBeUndefined();
  expectTypeOf(latestVersion).toEqualTypeOf<(versions: readonly string[]) => string | undefined>();
});
