// このファイルは書き換えないでください
import source from "../src/q03-17-latest-entry.ts?raw";
import { contract } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type LogEntry, latestEntry, printLatest } from "../src/q03-17-latest-entry";

test("問17 latestEntry", () => {
  expect(
    latestEntry([
      { message: "a", at: 1 },
      { message: "b", at: 3 },
    ]),
  ).toEqual({ message: "b", at: 3 });
  expect(latestEntry([])).toBeUndefined();
  expectTypeOf(latestEntry).parameters.toEqualTypeOf<[readonly LogEntry[]]>();
  expectTypeOf(latestEntry).returns.toEqualTypeOf<LogEntry | undefined>();
});

test("printLatest の確認", () => {
  expectTypeOf(printLatest).toEqualTypeOf<
    (entries: readonly LogEntry[], until: number, write: (s: string) => void) => boolean
  >();
  const lines: string[] = [];
  const write = (s: string): void => {
    lines.push(s);
  };
  const xs = Object.freeze([
    { at: 2, message: "a" },
    { at: 3, message: "b" },
    { at: 2, message: "c" },
  ]);
  expect(printLatest(xs, 1, write)).toBe(false);
  expect(printLatest(xs, 2, write)).toBe(true);
  expect(printLatest(xs, 4, write)).toBe(true);
  expect(lines).toStrictEqual(["2: a", "3: b"]);
});

test("interface と実装・継承の宣言", () => {
  expect(contract(source, "LogEntry")).toBe(true);
});
