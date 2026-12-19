// このファイルは書き換えないでください
import source from "../src/q07-11-priority-label.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { priorityLabel, priorityTitle } from "../src/q07-11-priority-label";
test("問11 priorityLabel", () => {
  expect(priorityLabel(1)).toBe("高");
  expect(priorityLabel(3)).toBe("低");
  expectTypeOf(priorityLabel).parameters.toEqualTypeOf<[1 | 2 | 3]>();
  expectTypeOf(priorityLabel).returns.toEqualTypeOf<"高" | "中" | "低">();
});

test("priorityTitle の確認", () => {
  expect(priorityTitle(1, " 会議 ")).toBe("【高】会議");
  expect(priorityTitle(3, " ")).toBe("【低】無題");
  expectTypeOf(priorityTitle).toEqualTypeOf<(level: 1 | 2 | 3, title: string) => string>();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["priorityLabel", "priorityTitle"]) {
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
});
