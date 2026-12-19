// このファイルは書き換えないでください
import source from "../src/q05-13-labeled.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { labeled, appendLabel } from "../src/q05-13-labeled";
test("問13 labeled", () => {
  expect(labeled("todo", "買い物", "掃除")).toBe("[todo] 買い物, 掃除");
  expect(labeled("todo")).toBe("[todo]");
  expectTypeOf(labeled).parameters.toEqualTypeOf<[string, ...string[]]>();
  expectTypeOf(labeled).returns.toEqualTypeOf<string>();
});

test("appendLabel の確認", () => {
  expectTypeOf(appendLabel).toEqualTypeOf<
    (log: string[], label: string, ...items: string[]) => void
  >();
  const lines = ["先頭"];
  appendLabel(lines, "色", " 赤 ", "", "青", "赤");
  expect(lines).toStrictEqual(["先頭", "[色] 赤, 青"]);
  appendLabel(lines, "空");
  expect(lines.at(-1)).toBe("[空]");
});

test("引数の書き方を確かめる", () => {
  expect(declaration(source, "labeled").params.some((p) => p.type === "RestElement")).toBe(true);
});
