import { describe, expect, it } from "vitest";
import { formatGoalWeek, goalProgressPercent, isWeeklyGoalTarget } from "./group-weekly-goal";

describe("formatGoalWeek", () => {
  it.each([
    ["2026-11-23", "11月23日 (月) 〜 11月29日 (日)"],
    ["2026-12-28", "12月28日 (月) 〜 1月3日 (日)"],
  ])("週の開始日 %s から月曜〜日曜の期間を表示する", (start, expected) => {
    expect(formatGoalWeek(start)).toBe(expected);
  });
});

describe("goalProgressPercent", () => {
  it.each([
    [0, 20, 0],
    [7, 20, 35],
    [20, 20, 100],
    [21, 20, 100],
  ])("%i / %i 件を %i%% と表示する", (count, target, expected) => {
    expect(goalProgressPercent(count, target)).toBe(expected);
  });
});

describe("isWeeklyGoalTarget", () => {
  it.each([1, 1000])("%s 件を受け付ける", (target) => {
    expect(isWeeklyGoalTarget(target)).toBe(true);
  });

  it.each([0, 1001, 1.5, Number.NaN])("%s 件を受け付けない", (target) => {
    expect(isWeeklyGoalTarget(target)).toBe(false);
  });
});
