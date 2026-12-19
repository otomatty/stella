// このファイルは書き換えないでください
import source from "../src/q01-06-level.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type Level, type LevelPair } from "../src/q01-06-level";
test("問6 Level", () => {
  expectTypeOf<Level>().toEqualTypeOf<1 | 2 | 3>();
});

test("LevelPair の型", () => {
  expectTypeOf<LevelPair>().toEqualTypeOf<[1 | 2 | 3, 1 | 2 | 3]>();
});

test("指定された型の作り方を確認する", () => {
  const tagsLevel = typeOperators(source, "Level");
  expect(tagsLevel, "Level").toContain("typeof LEVELS");
  expect(tagsLevel, "Level").toContain("[]");
});
