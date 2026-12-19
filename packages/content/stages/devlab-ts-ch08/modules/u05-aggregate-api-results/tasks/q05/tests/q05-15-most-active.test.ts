// このファイルは書き換えないでください
import source from "../src/q05-15-most-active.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { mostActive } from "../src/q05-15-most-active";
test("問15 mostActive", async () => {
  await expect(mostActive([2, 1, 4])).resolves.toBe("山田");
  await expect(mostActive([3, 2])).resolves.toBe("佐藤");
  await expect(mostActive([3])).resolves.toBeUndefined();
  expectTypeOf(mostActive).returns.toEqualTypeOf<Promise<string | undefined>>();
});

test("境界と組み合わせ", async () => {
  await expect(mostActive([9, 4, 3])).resolves.toBe("田中");
  await expect(mostActive([])).resolves.toBeUndefined();
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["mostActive"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
