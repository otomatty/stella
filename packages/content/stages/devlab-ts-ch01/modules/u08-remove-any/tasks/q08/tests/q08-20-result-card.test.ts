// このファイルは書き換えないでください
import source from "../src/q08-20-result-card.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { grade, resultCard } from "../src/q08-20-result-card";
test("問20 評価の型と境界", () => {
  expectTypeOf(grade).toEqualTypeOf<(score: number) => "A" | "B" | "C">();
  expectTypeOf(resultCard).toEqualTypeOf<(name: string, a: number, b: number) => string>();
  expect(grade(80)).toBe("A");
  expect(grade(79)).toBe("B");
  expect(grade(60)).toBe("B");
  expect(grade(59)).toBe("C");
});
test("成績票は平均を丸めてから評価する", () => {
  expect(resultCard(" 上野 ", 79, 80)).toBe("上野：80点（A）");
  expect(resultCard("高橋", 59, 60)).toBe("高橋：60点（B）");
  expect(resultCard("安藤", 0, 100)).toBe("安藤：50点（C）");
});
test("平均だけが範囲内でも不正な入力は受け付けない", () => {
  expect(resultCard(" ", 100, 100)).toBe("入力エラー");
  expect(resultCard("上野", 101, 50)).toBe("入力エラー");
  expect(resultCard("上野", 100, -1)).toBe("入力エラー");
  expect(resultCard("上野", NaN, 78)).toBe("入力エラー");
  expect(resultCard("上野", 88, Infinity)).toBe("入力エラー");
});

test("引数と戻り値を明示する", () => {
  for (const name of ["grade", "resultCard"]) {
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
  expect(nodes(declaration(source, "grade").body, "TSAnyKeyword")).toHaveLength(0);
});
