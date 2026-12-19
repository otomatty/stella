// このファイルは書き換えないでください
import source from "../src/q05-19-check-with-log.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { checkWithLog, inspectUntilBad } from "../src/q05-19-check-with-log";
test("問19 checkWithLog", () => {
  const log: string[] = [];
  expect(checkWithLog(log, "1")).toBe(true);
  expect(checkWithLog(log, "{")).toBe(false);
  expect(log).toEqual(["checked", "checked"]);
  expectTypeOf(checkWithLog).parameters.toEqualTypeOf<[string[], string]>();
  expectTypeOf(checkWithLog).returns.toEqualTypeOf<boolean>();
});

test("inspectUntilBad の確認", () => {
  expect(inspectUntilBad([], ["0", "false"])).toBe(2);
  expect(inspectUntilBad([], [])).toBe(0);
  expectTypeOf(inspectUntilBad).toEqualTypeOf<
    (log: string[], texts: readonly string[]) => number
  >();
  const log = ["前"];
  expect(inspectUntilBad(log, ["null", "{", "a"])).toBe(1);
  expect(log).toStrictEqual(["前", "checked", "checked"]);
  const bad: string[] = [];
  expect(inspectUntilBad(bad, ["?", "1"])).toBe(0);
  expect(bad).toStrictEqual(["checked"]);
});

test("空行は検査回数から除き、失敗した行までを記録する", () => {
  const log = ["先頭"];
  expect(inspectUntilBad(log, [" ", "0", "\t", "false", "", "]", "1"])).toBe(2);
  expect(log).toStrictEqual(["先頭", "checked", "checked", "checked"]);
  const empty: string[] = [];
  expect(inspectUntilBad(empty, ["  ", ""])).toBe(0);
  expect(empty).toStrictEqual([]);
});

test("例外を捕まえる処理と最後まで行う記録", () => {
  const body = declaration(source, "checkWithLog").body;
  expect(
    nodes(body, "TryStatement").some(
      (node) =>
        node.handler !== null &&
        node.finalizer !== null &&
        nodes(node.finalizer, "CallExpression").length > 0,
    ),
  ).toBe(true);
});
