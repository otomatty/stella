// このファイルは書き換えないでください
import source from "../src/q01-07-count-down.ts?raw";
import { declaration, nodes, updatedVariables } from "./syntax";
import { expect, test } from "vitest";
import { countDown } from "../src/q01-07-count-down";
test("問7 countDown", () => {
  expect(countDown(3)).toBe("3, 2, 1, 発射");
  expect(countDown(1)).toBe("1, 発射");
  expect(countDown(0)).toBe("発射");
});

test("隣り合う数の間に区切りを入れる", () => {
  expect(countDown(2)).toBe("2, 1, 発射");
  expect(countDown(5)).toBe("5, 4, 3, 2, 1, 発射");
});

test("指定された変数と処理を countDown で使う", () => {
  const body = declaration(source, "countDown").body;
  expect(updatedVariables(body).size).toBeGreaterThanOrEqual(1);
  expect(nodes(body, "ForStatement").length).toBeGreaterThan(0);
});
