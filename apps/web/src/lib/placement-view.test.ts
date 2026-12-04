import type { LearnerQuizQuestion } from "@stella/shared/cms/types";
import { describe, expect, it } from "vitest";
import type { PlacementDetails } from "./placement-api";
import {
  canShowPlacementPassed,
  hasAllPlacementAnswers,
  placementPhase,
  placementRetryLabel,
} from "./placement-view";

const question: LearnerQuizQuestion = {
  id: "q1",
  kind: "single",
  prompt: "設問",
  points: 1,
  order: 0,
  options: [{ id: "a", label: "選択肢", order: 0 }],
};
const details: PlacementDetails = { available: true, pass_rate: 0.8, questions: [question] };

describe("placementPhase", () => {
  it("受験状況が届くまで読み込み中を表示する", () => {
    expect(placementPhase(null, false)).toBe("loading");
  });

  it("受験可能で設問がある場合にクイズを表示する", () => {
    expect(placementPhase(details, false)).toBe("quiz");
    expect(placementPhase({ ...details, questions: [] }, false)).toBe("unavailable");
    expect(placementPhase({ ...details, available: false }, false)).toBe("unavailable");
  });

  it("不合格後の待ち時間を表示する", () => {
    expect(
      placementPhase({ ...details, available: false, retry_at: "2026-12-05T00:00:00Z" }, false),
    ).toBe("waiting");
  });

  it("全コード問題の合格かステージの解放で合格を表示する", () => {
    const problem = { task_id: "t1", problem_id: "p1", title: "コード問題", passed: true };
    const pending = { ...problem, problem_id: "p2", passed: false };
    const code = { ...details, status: "code" as const };
    expect(placementPhase({ ...code, problems: [problem, pending] }, false)).toBe("code");
    expect(placementPhase({ ...code, problems: [] }, false)).toBe("code");
    expect(placementPhase({ ...code, problems: [problem] }, false)).toBe("passed");
    expect(placementPhase(code, true)).toBe("passed");
  });
});

describe("placementRetryLabel", () => {
  it("日本時間で日付を繰り上げ、分を2桁で表示する", () => {
    expect(placementRetryLabel("2026-12-04T15:04:00Z")).toBe("12月5日 0:04 から再受験できます");
  });
});

describe("hasAllPlacementAnswers", () => {
  it("各設問で選択肢が1つ以上選ばれている場合に採点できる", () => {
    const questions = [question, { ...question, id: "q2", kind: "multiple" as const }];
    expect(hasAllPlacementAnswers(questions, new Map([["q1", ["a"]]]))).toBe(false);
    expect(
      hasAllPlacementAnswers(
        questions,
        new Map([
          ["q1", ["a"]],
          ["q2", []],
        ]),
      ),
    ).toBe(false);
    expect(
      hasAllPlacementAnswers(
        questions,
        new Map([
          ["q1", ["a"]],
          ["q2", ["b", "c"]],
        ]),
      ),
    ).toBe(true);
    expect(hasAllPlacementAnswers([], new Map())).toBe(false);
  });
});

describe("canShowPlacementPassed", () => {
  const stages = [
    { id: "a", state: "locked" },
    { id: "b", state: "unlocked" },
    { id: "c", state: "active" },
    { id: "d", state: "cleared" },
  ];
  it("locked 以外の状態だけ合格の表示にしてよい", () => {
    expect(canShowPlacementPassed(stages, "a")).toBe(false);
    expect(canShowPlacementPassed(stages, "b")).toBe(true);
    expect(canShowPlacementPassed(stages, "c")).toBe(true);
    expect(canShowPlacementPassed(stages, "d")).toBe(true);
  });
  it("見えない (配列に無い) ステージは合格にしない", () => {
    expect(canShowPlacementPassed(stages, "x")).toBe(false);
  });
});
