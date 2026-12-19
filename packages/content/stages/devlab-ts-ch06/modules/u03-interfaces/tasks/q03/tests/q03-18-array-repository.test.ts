// このファイルは書き換えないでください
import source from "../src/q03-18-array-repository.ts?raw";
import { contract, concrete } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { type Repository, ArrayRepository, lookup } from "../src/q03-18-array-repository";

test("問18 ArrayRepository", () => {
  const repo: Repository = new ArrayRepository(["a", "b"]);
  expect(repo.findById(2)).toBe("b");
  expect(repo.findById(3)).toBeUndefined();
});

test("lookup の確認", () => {
  expectTypeOf(lookup).toEqualTypeOf<
    (ids: readonly number[], main: Repository, backup: Repository) => (string | undefined)[]
  >();
  const src = ["", "海"];
  const a = new ArrayRepository(src);
  src[1] = "山";
  const seen: number[] = [];
  const b: Repository = {
    findById(id) {
      seen.push(id);
      return id === 3 ? "空" : undefined;
    },
  };
  expect(lookup([1, 3, 2, 4, 2], a, b)).toStrictEqual(["", "空", "海", undefined, "海"]);
  expect(seen).toStrictEqual([3, 4]);
  expect(lookup([], a, b)).toStrictEqual([]);
});

test("interface と実装・継承の宣言", () => {
  expect(contract(source, "Repository")).toBe(true);
  expect(concrete(source, "ArrayRepository").interfaces).toContain("Repository");
});
