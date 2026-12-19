// このファイルは書き換えないでください
import source from "../src/q01-05-sum-to.ts?raw";
import { declaration, nodes, updatedVariables } from "./syntax";
import { expect, test } from "vitest";
import { sumTo } from "../src/q01-05-sum-to";
test("問5 sumTo", () => {
  expect(sumTo(10)).toBe(55);
  expect(sumTo(1)).toBe(1);
  expect(sumTo(0)).toBe(0);
});

test("上限の数も加える", () => {
  expect(sumTo(2)).toBe(3);
  expect(sumTo(100)).toBe(5050);
});

test("指定された変数と処理を sumTo で使う", () => {
  const body = declaration(source, "sumTo").body;
  expect(updatedVariables(body).size).toBeGreaterThanOrEqual(1);
  expect(nodes(body, "ForStatement").length).toBeGreaterThan(0);
});
