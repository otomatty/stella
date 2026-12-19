// このファイルは書き換えないでください
import source from "../src/q05-04-names-of.ts?raw";
import { declaration, nodes } from "./syntax";
import { controlled } from "./controlled";
import { vi, afterEach, expect, expectTypeOf, test } from "vitest";
import { namesOf } from "../src/q05-04-names-of";
test("問4 namesOf", async () => {
  await expect(namesOf([3, 1])).resolves.toEqual(["鈴木", "山田"]);
  await expect(namesOf([1, 9])).rejects.toThrow("ユーザー 9 はいません");
  expectTypeOf(namesOf).returns.toEqualTypeOf<Promise<string[]>>();
});

afterEach(() => {
  vi.useRealTimers();
});

test("取得の開始と完了を別々に確かめる", async () => {
  vi.useFakeTimers();
  const r = controlled((id) => ({ id, name: `人${id}` }));
  const p = namesOf([2, 0, 1], r.load);
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([2, 0, 1]);
  r.at(2).finish();
  r.at(1).finish();
  r.at(0).finish();
  await expect(p).resolves.toStrictEqual(["人2", "人0", "人1"]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["namesOf"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
