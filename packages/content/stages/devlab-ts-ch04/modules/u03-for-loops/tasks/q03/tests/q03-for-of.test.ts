import source from "../src/q03-for-of.ts?raw";
import { declaration, nodes } from "./syntax";
import { describe, expect, expectTypeOf, test } from "vitest";
import { chunk, findFirstDuplicate, multiplicationTable, pageReport } from "../src/q03-for-of";

describe("chunk", () => {
  test("size 個ずつに区切る", () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    expect(chunk([1, 2, 3], 3)).toEqual([[1, 2, 3]]);
    expect(chunk([], 2)).toEqual([]);
  });

  test("size が 1 未満なら Error を投げる", () => {
    expect(() => chunk([1], 0)).toThrow(Error);
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(chunk).parameters.toEqualTypeOf<[readonly number[], number]>();
    expectTypeOf(chunk).returns.toEqualTypeOf<number[][]>();
  });
});

describe("findFirstDuplicate", () => {
  test("いちばん早く2回目が出てきた要素を返す", () => {
    expect(findFirstDuplicate(["a", "b", "c", "b", "a"])).toBe("b");
    expect(findFirstDuplicate(["x", "x"])).toBe("x");
  });

  test("重複がなければ undefined", () => {
    expect(findFirstDuplicate(["a", "b"])).toBeUndefined();
    expect(findFirstDuplicate([])).toBeUndefined();
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(findFirstDuplicate).parameters.toEqualTypeOf<[readonly string[]]>();
    expectTypeOf(findFirstDuplicate).returns.toEqualTypeOf<string | undefined>();
  });
});

describe("multiplicationTable", () => {
  test("n の段を並べる", () => {
    const table = multiplicationTable(3);
    expect(table).toHaveLength(9);
    expect(table[0]).toBe("3 × 1 = 3");
    expect(table[8]).toBe("3 × 9 = 27");
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(multiplicationTable).parameters.toEqualTypeOf<[number]>();
    expectTypeOf(multiplicationTable).returns.toEqualTypeOf<string[]>();
  });
});

test("pageReport の確認", () => {
  expect(pageReport(Object.freeze([2, 1, 4, -1, 4]), 2)).toStrictEqual({
    totals: [3, 3, 4],
    duplicate: "3",
  });
  expect(pageReport([1, 2, 2, 1], 1)).toStrictEqual({ totals: [1, 2, 2, 1], duplicate: "2" });
  expect(pageReport([], 2)).toStrictEqual({ totals: [], duplicate: undefined });
  expect(pageReport([0, 0, 3], 2)).toStrictEqual({ totals: [0, 3], duplicate: undefined });
  expectTypeOf(pageReport).toEqualTypeOf<
    (items: readonly number[], size: number) => { totals: number[]; duplicate: string | undefined }
  >();
});

test("指定した繰り返しで処理する", () => {
  for (const name of ["chunk", "findFirstDuplicate", "multiplicationTable"]) {
    const body = declaration(source, name).body;
    expect(
      ["ForStatement", "ForOfStatement"].some((kind) => nodes(body, kind).length > 0),
      name,
    ).toBe(true);
    const shortcuts = nodes(body, "MemberExpression").some((x) =>
      nodes(x.property, "Identifier").some((p) =>
        ["map", "filter", "reduce", "forEach"].includes(String(p.name)),
      ),
    );
    expect(shortcuts, name).toBe(false);
  }
});
