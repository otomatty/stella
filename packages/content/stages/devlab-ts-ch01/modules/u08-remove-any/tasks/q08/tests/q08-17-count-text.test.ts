// このファイルは書き換えないでください
import source from "../src/q08-17-count-text.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { countText } from "../src/q08-17-count-text";
test("問17 countText", () => {
  expect(countText(" 002 ", " 件 ")).toBe("2件");
  expect(countText("0", "個")).toBe("0個");
  expect(countText(" ", "件")).toBe("入力エラー");
  expect(countText("3.5", "個")).toBe("入力エラー");
  expect(countText("-1", "個")).toBe("入力エラー");
  expect(countText("10", " ")).toBe("入力エラー");
  expect(countText("a", "件")).toBe("入力エラー");
  expectTypeOf(countText).toEqualTypeOf<(raw: string, unit: string) => string>();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["countText"]) {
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
  expect(nodes(declaration(source, "countText").body, "TSAnyKeyword")).toHaveLength(0);
});
