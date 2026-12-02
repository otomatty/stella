import { expect, test } from "vitest";
import { canEnterStudio } from "../src/v01-01-studio-entry.js";

test("録音室への入室 (true, true, 45)", () => {
  expect(canEnterStudio(true, true, 45)).toBe(false);
});

test("録音室への入室 (false, true, 44)", () => {
  expect(canEnterStudio(false, true, 44)).toBe(true);
});

test("録音室への入室 (false, true, 45)", () => {
  expect(canEnterStudio(false, true, 45)).toBe(true);
});

test("録音室への入室 (false, true, 46)", () => {
  expect(canEnterStudio(false, true, 46)).toBe(false);
});

test("録音室への入室 (false, false, 45)", () => {
  expect(canEnterStudio(false, false, 45)).toBe(false);
});

test("録音室への入室 (false, false, 46)", () => {
  expect(canEnterStudio(false, false, 46)).toBe(false);
});
