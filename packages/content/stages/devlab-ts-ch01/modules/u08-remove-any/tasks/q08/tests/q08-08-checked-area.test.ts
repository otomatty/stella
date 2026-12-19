// このファイルは書き換えないでください
import source from "../src/q08-08-checked-area.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { checkedArea } from "../src/q08-08-checked-area";
test("問8 checkedArea", () => {
  expect(checkedArea(2, 5)).toBe(10);
  expect(checkedArea(0, 2)).toBe(0);
  expect(() => checkedArea(-1, 2)).toThrow(Error);
  expect(() => checkedArea(2, -1)).toThrow(Error);
  expectTypeOf(checkedArea).toEqualTypeOf<(width: number, height: number) => number>();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["checkedArea"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeTruthy();
    expect(
      fn.params.every(
        (p) =>
          p.type === "Identifier" && p.typeAnnotation !== null && p.typeAnnotation !== undefined,
      ),
      name,
    ).toBe(true);
  }
  expect(nodes(declaration(source, "checkedArea").body, "TSAnyKeyword")).toHaveLength(0);
});
