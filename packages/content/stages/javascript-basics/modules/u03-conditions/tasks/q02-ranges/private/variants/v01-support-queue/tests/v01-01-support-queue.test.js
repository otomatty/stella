import { expect, test } from "vitest";
import { queuePriority } from "../src/v01-01-support-queue.js";

test("未対応件数 (0)", () => {
  expect(queuePriority(0)).toBe("normal");
});

test("未対応件数 (4)", () => {
  expect(queuePriority(4)).toBe("normal");
});

test("未対応件数 (5)", () => {
  expect(queuePriority(5)).toBe("soon");
});

test("未対応件数 (6)", () => {
  expect(queuePriority(6)).toBe("soon");
});

test("未対応件数 (14)", () => {
  expect(queuePriority(14)).toBe("soon");
});

test("未対応件数 (15)", () => {
  expect(queuePriority(15)).toBe("urgent");
});

test("未対応件数 (16)", () => {
  expect(queuePriority(16)).toBe("urgent");
});
