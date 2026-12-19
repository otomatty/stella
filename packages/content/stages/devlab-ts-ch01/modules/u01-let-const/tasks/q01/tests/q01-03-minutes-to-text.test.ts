// このファイルは書き換えないでください
import source from "../src/q01-03-minutes-to-text.ts?raw";
import { declaration, nodes, usedConstants } from "./syntax";
import { expect, test } from "vitest";
import { minutesToText } from "../src/q01-03-minutes-to-text";
test("問3 minutesToText", () => {
  expect(minutesToText(125)).toBe("2時間5分");
  expect(minutesToText(60)).toBe("1時間0分");
  expect(minutesToText(45)).toBe("0時間45分");
});

test("0分と時間が切り替わる直前・直後", () => {
  expect(minutesToText(0)).toBe("0時間0分");
  expect(minutesToText(59)).toBe("0時間59分");
  expect(minutesToText(61)).toBe("1時間1分");
});

test("指定された変数と処理を minutesToText で使う", () => {
  const body = declaration(source, "minutesToText").body;
  expect(usedConstants(body)).toBeGreaterThanOrEqual(2);
  expect(nodes(body, "TemplateLiteral").length).toBeGreaterThan(0);
});
