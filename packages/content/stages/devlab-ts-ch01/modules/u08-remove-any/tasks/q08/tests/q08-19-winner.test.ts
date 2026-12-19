// このファイルは書き換えないでください
import source from "../src/q08-19-winner.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { winner } from "../src/q08-19-winner";
test("問19 winner", () => {
  expect(winner(" May ", "2", "Bo", "10")).toBe("May");
  expect(winner("A", "10", " B ", "9.5")).toBe("B");
  expect(winner("A", "5", "B", "5.0")).toBe("引き分け");
  expect(winner("A", "1", " a ", "2")).toBe("無効");
  expect(winner(" ", "1", "B", "2")).toBe("無効");
  expect(winner("A", "0", "B", "1")).toBe("無効");
  expect(winner("A", "2", "B", "x")).toBe("無効");
  expectTypeOf(winner).toEqualTypeOf<
    (left: string, a: string, right: string, b: string) => string
  >();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["winner"]) {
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
  expect(nodes(declaration(source, "winner").body, "TSAnyKeyword")).toHaveLength(0);
});
