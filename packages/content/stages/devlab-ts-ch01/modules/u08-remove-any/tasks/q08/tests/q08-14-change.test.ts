// このファイルは書き換えないでください
import source from "../src/q08-14-change.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { change } from "../src/q08-14-change";
test("問14 change", () => {
  expect(change(80, 79, 80)).toBe("同");
  expect(change(80, 80, 81)).toBe("上");
  expect(change(80, 77, 80)).toBe("下");
  expectTypeOf(change).toEqualTypeOf<
    (previous: number, a: number, b: number) => "上" | "同" | "下"
  >();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["change"]) {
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
  expect(nodes(declaration(source, "change").body, "TSAnyKeyword")).toHaveLength(0);
});
