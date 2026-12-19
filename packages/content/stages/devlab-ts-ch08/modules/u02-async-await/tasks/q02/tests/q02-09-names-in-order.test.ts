// このファイルは書き換えないでください
import source from "../src/q02-09-names-in-order.ts?raw";
import { declaration, nodes } from "./syntax";
import { controlled } from "./controlled";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { namesInOrder } from "../src/q02-09-names-in-order";
afterEach(() => {
  vi.useRealTimers();
});

test("問9 namesInOrder", async () => {
  await expect(namesInOrder([3, 1])).resolves.toEqual(["鈴木", "山田"]);
  await expect(namesInOrder([1, 9])).rejects.toThrow("ユーザー 9 はいません");
  expectTypeOf(namesInOrder).returns.toEqualTypeOf<Promise<string[]>>();
});

test("取得の開始と完了を別々に確かめる", async () => {
  vi.useFakeTimers();
  const r = controlled((id) => ({ id, name: `人${id}`, age: id * 10 }));
  const result = namesInOrder([1, 3], r.load);
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([1]);
  r.at(0).finish();
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([1, 3]);
  r.at(1).finish();
  await expect(result).resolves.toStrictEqual(["人1", "人3"]);
});

test("namesInOrder の境界と組み合わせ（1）", async () => {
  await expect(namesInOrder([2, 99])).rejects.toThrow("ユーザー 99 はいません");
});

test("失敗したら次を始めない", async () => {
  const calls: number[] = [];
  await expect(
    namesInOrder([1, 3], (id) => {
      calls.push(id);
      return Promise.reject(new Error("停止"));
    }),
  ).rejects.toThrow("停止");
  expect(calls).toStrictEqual([1]);
});

test("namesInOrder の境界と組み合わせ（2）", async () => {
  await expect(namesInOrder([])).resolves.toStrictEqual([]);
  await expect(namesInOrder([1, 1])).resolves.toStrictEqual(["山田", "山田"]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["namesInOrder"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
