// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { formatBytes } from "../src/q02-12-format-bytes";
test("問12 formatBytes", () => {
  expect(formatBytes(512)).toBe("512 B");
  expect(formatBytes(1536)).toBe("1.5 KB");
  expect(formatBytes(2 * 1024 * 1024)).toBe("2.0 MB");
  expectTypeOf(formatBytes).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(formatBytes).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(formatBytes(1023)).toBe("1023 B");
  expect(formatBytes(1024)).toBe("1.0 KB");
  expect(formatBytes(1048576)).toBe("1.0 MB");
});
