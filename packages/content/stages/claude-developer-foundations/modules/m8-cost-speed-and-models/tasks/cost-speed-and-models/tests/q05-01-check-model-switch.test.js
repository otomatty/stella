import { describe, expect, test } from "vitest";
import { canSwitch } from "../src/q05-01-check-model-switch.js";

const current = "claude-opus-5-5";
const candidate = "claude-haiku-5-5";

const requirements = {
  evalSetVersion: "v3",
  minPassRate: 95,
  maxP95Ms: 1600,
  maxCostPerCompletedTask: 8,
};

const currentRun = {
  model: current,
  evalSetVersion: "v3",
  passRate: 97,
  p95Ms: 1500,
  unitPrice: 6,
  costPerCompletedTask: 7,
};

const candidateRun = {
  model: candidate,
  evalSetVersion: "v3",
  passRate: 97,
  p95Ms: 1600,
  unitPrice: 2,
  costPerCompletedTask: 8,
};

describe("canSwitch", () => {
  test("同じ版で品質を保ち、時間と費用が上限ちょうどなら切り替えられる", () => {
    const result = canSwitch(
      current,
      candidate,
      [currentRun, candidateRun],
      requirements,
    );
    expect(result).toEqual({ canSwitch: true, reasons: [] });
  });

  test("候補に別の版の記録しかなければ切り替えられない", () => {
    const result = canSwitch(
      current,
      candidate,
      [currentRun, { ...candidateRun, evalSetVersion: "v4", passRate: 99 }],
      requirements,
    );
    expect(result).toEqual({ canSwitch: false, reasons: ["eval-set"] });
  });

  test("最低合格率か現行の合格率を下回れば品質の理由を返す", () => {
    const result = canSwitch(
      current,
      candidate,
      [currentRun, { ...candidateRun, passRate: 96 }],
      requirements,
    );
    expect(result).toEqual({ canSwitch: false, reasons: ["quality"] });
    const belowMinimum = canSwitch(
      current,
      candidate,
      [
        { ...currentRun, passRate: 93 },
        { ...candidateRun, passRate: 94 },
      ],
      requirements,
    );
    expect(belowMinimum).toEqual({ canSwitch: false, reasons: ["quality"] });
  });

  test("応答時間だけが上限を超えれば時間の理由を返す", () => {
    const result = canSwitch(
      current,
      candidate,
      [currentRun, { ...candidateRun, p95Ms: 1601 }],
      requirements,
    );
    expect(result).toEqual({ canSwitch: false, reasons: ["latency"] });
  });

  test("料金の判定は最初の単価よりも完了までの費用で決まる", () => {
    const result = canSwitch(
      current,
      candidate,
      [currentRun, { ...candidateRun, unitPrice: 7 }],
      requirements,
    );
    expect(result).toEqual({ canSwitch: true, reasons: [] });
    const overBudget = canSwitch(
      current,
      candidate,
      [currentRun, { ...candidateRun, costPerCompletedTask: 9 }],
      requirements,
    );
    expect(overBudget).toEqual({ canSwitch: false, reasons: ["cost"] });
  });

  test("別の版の好成績で埋めず、指定の版で満たさない条件をすべて返す", () => {
    const result = canSwitch(
      current,
      candidate,
      [
        { ...candidateRun, evalSetVersion: "v4", passRate: 99, p95Ms: 1000 },
        currentRun,
        { ...candidateRun, passRate: 94, p95Ms: 2000, costPerCompletedTask: 9 },
      ],
      requirements,
    );
    expect(result).toEqual({
      canSwitch: false,
      reasons: ["quality", "latency", "cost"],
    });
  });
});
