// このファイルは書き換えないでください
import source from "../src/q03-10-memory-store.ts?raw";
import { contract, concrete } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { type KeyValueStore, MemoryStore, copyKeys } from "../src/q03-10-memory-store";

test("問10 MemoryStore", () => {
  const store: KeyValueStore = new MemoryStore();
  store.set("a", "1");
  expect(store.get("a")).toBe("1");
  expect(store.get("b")).toBeUndefined();
});

test("copyKeys の確認", () => {
  expectTypeOf(copyKeys).toEqualTypeOf<
    (from: KeyValueStore, to: KeyValueStore, keys: readonly string[]) => number
  >();
  const a = new MemoryStore();
  const b = new MemoryStore();
  a.set("x", "");
  a.set("y", "123");
  b.set("z", "z");
  expect(copyKeys(a, b, ["x", "z"])).toBe(1);
  expect(b.get("x")).toBe("");
  expect(b.get("z")).toBe("z");
  expect(b.get("y")).toBeUndefined();
  expect(copyKeys(a, b, [])).toBe(0);
});

test("interface と実装・継承の宣言", () => {
  expect(contract(source, "KeyValueStore")).toBe(true);
  expect(concrete(source, "MemoryStore").interfaces).toContain("KeyValueStore");
});
