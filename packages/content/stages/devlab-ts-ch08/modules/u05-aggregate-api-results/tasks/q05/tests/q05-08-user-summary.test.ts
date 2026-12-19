// このファイルは書き換えないでください
import source from "../src/q05-08-user-summary.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { userSummary, summaries } from "../src/q05-08-user-summary";
test("問8 userSummary", async () => {
  await expect(userSummary(1)).resolves.toBe("山田（投稿 3件）");
  await expect(userSummary(4)).resolves.toBe("田中（投稿 0件）");
  expectTypeOf(userSummary).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(userSummary).returns.toEqualTypeOf<Promise<string>>();
});

test("summaries の確認", async () => {
  expectTypeOf(summaries).toEqualTypeOf<(ids: readonly number[]) => Promise<string[]>>();
  await expect(summaries([3, 4, 9, 2])).resolves.toStrictEqual([
    "田中（投稿 0件）",
    "佐藤（投稿 1件）",
  ]);
  await expect(summaries([3, 9])).resolves.toStrictEqual([]);
  await expect(summaries([])).resolves.toStrictEqual([]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["userSummary"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
