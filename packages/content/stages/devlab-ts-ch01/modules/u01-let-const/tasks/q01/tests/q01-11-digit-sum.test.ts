// このファイルは書き換えないでください
import source from "../src/q01-11-digit-sum.ts?raw";
import { declaration, nodes, updatedVariables } from "./syntax";
import { expect, test } from "vitest";
import { digitSum } from "../src/q01-11-digit-sum";
test("問11 digitSum", () => {
  expect(digitSum(1234)).toBe(10);
  expect(digitSum(9)).toBe(9);
  expect(digitSum(0)).toBe(0);
});

test("途中や末尾に0を含む数", () => {
  expect(digitSum(40005)).toBe(9);
  expect(digitSum(9070)).toBe(16);
});

test("指定された変数と処理を digitSum で使う", () => {
  const body = declaration(source, "digitSum").body;
  expect(updatedVariables(body).size).toBeGreaterThanOrEqual(1);
  expect(nodes(body, "WhileStatement").length).toBeGreaterThan(0);
});
