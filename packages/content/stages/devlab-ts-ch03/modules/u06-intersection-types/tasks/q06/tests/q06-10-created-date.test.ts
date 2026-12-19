// このファイルは書き換えないでください
import source from "../src/q06-10-created-date.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import {
  createdDate,
  type Identified,
  type Timestamped,
  createdOn,
} from "../src/q06-10-created-date";
test("問10 createdDate", () => {
  expect(createdDate({ id: 1, createdAt: new Date("2026-12-01T09:00:00Z") })).toBe("2026-12-01");
  expectTypeOf(createdDate).parameters.toEqualTypeOf<[Identified & Timestamped]>();
  expectTypeOf(createdDate).returns.toEqualTypeOf<string>();
});

test("createdOn の確認", () => {
  expect(
    createdOn(
      [
        { id: 1, createdAt: new Date("2026-01-02T00:00:00+09:00") },
        { id: 2, createdAt: new Date("2026-01-02T00:00:00Z") },
      ],
      "2026-01-01",
    ),
  ).toStrictEqual([1]);
  expect(createdOn([], "2026-01-01")).toStrictEqual([]);
  expectTypeOf(createdOn).toEqualTypeOf<
    (items: readonly (Identified & Timestamped)[], day: string) => number[]
  >();
});

test("宣言で型を組み合わせる", () => {
  const fn = declaration(source, "createdDate");
  expect(nodes([fn.params, fn.returnType], "TSIntersectionType").length).toBeGreaterThan(0);
});
