// このファイルは書き換えないでください
import source from "../src/q04-06-error-logger.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { Logger, ErrorLogger } from "../src/q04-06-error-logger";

test("問6 ErrorLogger", () => {
  expect(new Logger().format("起動")).toBe("[LOG] 起動");
  expect(new ErrorLogger().format("失敗")).toBe("[ERROR] 失敗");
});

test("境界と組み合わせ", () => {
  class Custom extends ErrorLogger {
    override prefix(): string {
      return "[X]";
    }
  }
  expect(new Custom().format("再試行")).toBe("[X] 再試行");
});

test("親クラスを継承する宣言", () => {
  expect(concrete(source, "ErrorLogger").parent).toBe("Logger");
});
