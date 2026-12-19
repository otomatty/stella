// このファイルは書き換えないでください
import source from "../src/q06-13-oldest-name.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { oldestName, type Named, type Aged } from "../src/q06-13-oldest-name";
test("問13 oldestName", () => {
  expect(
    oldestName([
      { name: "山田", age: 30 },
      { name: "佐藤", age: 45 },
    ]),
  ).toBe("佐藤");

  expectTypeOf(oldestName).parameters.toEqualTypeOf<[readonly (Named & Aged)[]]>();
  expectTypeOf(oldestName).returns.toEqualTypeOf<string>();
});

test("年長者が複数いるとき元の順に選ぶ", () => {
  expect(
    oldestName(
      Object.freeze([
        { name: "A", age: 4 },
        { name: "B", age: 8 },
        { name: "C", age: 8 },
      ]),
    ),
  ).toBe("B");
  expect(oldestName([{ name: "Z", age: 0 }])).toBe("Z");
  expect(() => oldestName([])).toThrow(Error);
});

test("宣言で型を組み合わせる", () => {
  const fn = declaration(source, "oldestName");
  expect(nodes([fn.params, fn.returnType], "TSIntersectionType").length).toBeGreaterThan(0);
});
