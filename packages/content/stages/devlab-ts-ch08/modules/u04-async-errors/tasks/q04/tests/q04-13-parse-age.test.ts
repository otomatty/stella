// このファイルは書き換えないでください
import source from "../src/q04-13-parse-age.ts?raw";
import { declaration } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { parseAge, collectAges } from "../src/q04-13-parse-age";
afterEach(() => {
  vi.useRealTimers();
});

test("問13 parseAge", async () => {
  await expect(parseAge(() => Promise.resolve("20"))).resolves.toBe(20);
  await expect(parseAge(() => Promise.resolve("-1"))).rejects.toThrow("年齢が正しくありません: -1");
  await expect(parseAge(() => Promise.resolve("abc"))).rejects.toThrow(
    "年齢が正しくありません: abc",
  );
  expectTypeOf(parseAge).parameters.toEqualTypeOf<[() => Promise<string>]>();
  expectTypeOf(parseAge).returns.toEqualTypeOf<Promise<number>>();
});

test("collectAges の確認", async () => {
  expectTypeOf(collectAges).toEqualTypeOf<
    (tasks: readonly (() => Promise<string>)[]) => Promise<{ ages: number[]; invalid: number[] }>
  >();
  await expect(
    collectAges([
      () => Promise.resolve("0"),
      () => Promise.resolve(" "),
      () => Promise.reject(new Error("停止")),
      () => Promise.resolve("2.5"),
      () => Promise.resolve(" 8 "),
    ]),
  ).resolves.toStrictEqual({ ages: [0, 8], invalid: [1, 2, 3] });
  await expect(collectAges([])).resolves.toStrictEqual({ ages: [], invalid: [] });
  await expect(parseAge(() => Promise.resolve(""))).rejects.toThrow("年齢が正しくありません");
});

test("非同期の実行と例外処理", () => {
  expect(declaration(source, "parseAge").async).toBe(true);
});
