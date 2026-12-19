// このファイルは書き換えないでください
import source from "../src/q03-14-log-text.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { logText, writeLog } from "../src/q03-14-log-text";
test("問14 logText", () => {
  expect(logText("起動")).toBe("[INFO] 起動");
  expect(logText("起動", "warn")).toBe("[WARN] 起動");
  expectTypeOf(logText).parameters.toEqualTypeOf<[string, ("info" | "warn")?]>();
  expectTypeOf(logText).returns.toEqualTypeOf<string>();
});

test("writeLog の確認", () => {
  expectTypeOf(writeLog).toEqualTypeOf<
    (lines: string[], message: string, level?: "info" | "warn") => void
  >();
  const lines: string[] = [];
  writeLog(lines, " X ");
  writeLog(lines, "X", "info");
  expect(lines).toStrictEqual(["[INFO] X"]);
  writeLog(lines, " ");
  writeLog(lines, "X", "warn");
  expect(lines).toStrictEqual(["[INFO] X", "[WARN] X"]);
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "logText").params.filter((p) =>
      nodes(p, "Identifier").some((id) => Object.is(id, p) && id.optional === true),
    ).length,
  ).toBe(1);
});
