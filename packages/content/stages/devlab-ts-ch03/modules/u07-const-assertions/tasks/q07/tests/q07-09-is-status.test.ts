// このファイルは書き換えないでください
import source from "../src/q07-09-is-status.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { isStatus } from "../src/q07-09-is-status";
test("問9 isStatus", () => {
  expect(isStatus("doing")).toBe(true);
  expect(isStatus("closed")).toBe(false);
  expectTypeOf(isStatus).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(isStatus).returns.toEqualTypeOf<boolean>();
});

test("境界と組み合わせ", () => {
  expect(isStatus("done")).toBe(true);
  expect(isStatus("todo")).toBe(true);
  expect(isStatus("DONE")).toBe(false);
  expect(isStatus(" done")).toBe(false);
});

test("指定された定数を some で調べる", () => {
  expect(
    nodes(declaration(source, "isStatus").body, "MemberExpression").some(
      (x) =>
        nodes(x.object, "Identifier").some((i) => i.name === "STATUSES") &&
        nodes(x.property, "Identifier").some((i) => i.name === "some"),
    ),
  ).toBe(true);
});
