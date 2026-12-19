// このファイルは書き換えないでください
import source from "../src/q01-04-average3.ts?raw";
import { declaration, usedConstants } from "./syntax";
import { expect, test } from "vitest";
import { average3 } from "../src/q01-04-average3";
test("問4 average3", () => {
  expect(average3(1, 2, 6)).toBe(3);
  expect(average3(10, 20, 30)).toBe(20);
});

test("負の数も足し、割り切れなくても丸めない", () => {
  expect(average3(-3, 0, 4)).toBeCloseTo(0.3333333333333333);
  expect(average3(-3, -6, 0)).toBe(-3);
});

test("指定された変数と処理を average3 で使う", () => {
  const body = declaration(source, "average3").body;
  expect(usedConstants(body)).toBeGreaterThanOrEqual(1);
});
