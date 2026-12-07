import { describe, expect, it } from "vitest";
import {
  createGoalResponseGate,
  formatGoalWeek,
  goalProgressPercent,
  isWeeklyGoalTarget,
} from "./group-weekly-goal";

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

describe("createGoalResponseGate", () => {
  it("新しい応答の後に届いた古い応答は捨てる", () => {
    const gate = createGoalResponseGate();
    const first = gate.start();
    const second = gate.start();
    expect(gate.accept(second)).toBe(true);
    expect(gate.accept(first)).toBe(false);
  });

  it("取り直しが失敗しても、前に始めた最初の読み込みの成功は反映する", () => {
    const gate = createGoalResponseGate();
    const initial = gate.start();
    const refresh = gate.start();
    expect(gate.acceptFailure(refresh)).toBe(true);
    expect(gate.accept(initial)).toBe(true);
  });

  it("新しい取得が成功した後では、古い取得の失敗を表示しない", () => {
    const gate = createGoalResponseGate();
    const first = gate.start();
    const second = gate.start();
    expect(gate.accept(second)).toBe(true);
    expect(gate.acceptFailure(first)).toBe(false);
  });

  it("保存の成功後は、保存より前に始まった取得を捨て、後に始まった取得は反映する", () => {
    const gate = createGoalResponseGate();
    const before = gate.start();
    gate.acceptSave();
    expect(gate.accept(before)).toBe(false);
    expect(gate.acceptFailure(before)).toBe(false);
    const after = gate.start();
    expect(gate.accept(after)).toBe(true);
  });
});
