// このファイルは書き換えないでください
import source from "../src/q03-09-memory-logger.ts?raw";
import { contract, concrete } from "./syntax";
import { expect, test } from "vitest";
import { type Logger, MemoryLogger } from "../src/q03-09-memory-logger";

test("問9 MemoryLogger", () => {
  const memory = new MemoryLogger();
  const logger: Logger = memory;
  logger.log("a");
  logger.log("b");
  expect(memory.lines).toEqual(["a", "b"]);
});

test("境界と組み合わせ", () => {
  const a = new MemoryLogger();
  a.log("");
  a.log("p");
  expect(a.lines).toStrictEqual(["", "p"]);
  expect(new MemoryLogger().lines).toStrictEqual([]);
});

test("interface と実装・継承の宣言", () => {
  expect(contract(source, "Logger")).toBe(true);
  expect(concrete(source, "MemoryLogger").interfaces).toContain("Logger");
});
