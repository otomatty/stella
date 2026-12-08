import { describe, expect, it } from "vitest";
import {
  answerEffect,
  dueLabel,
  estimatedMinutes,
  streakAfter,
  streakDots,
  todayProgress,
  trainingTopic,
} from "./training-view";

const today = "2026-12-01";

describe("特訓の表示", () => {
  it("連続正解の点は、灯った数と、今日の問題だけ次に灯る点を出す", () => {
    expect(streakDots(0, "today")).toEqual(["next", "empty", "empty"]);
    expect(streakDots(2, "today")).toEqual(["lit", "lit", "next"]);
    expect(streakDots(1, "later")).toEqual(["lit", "empty", "empty"]);
    expect(streakDots(2, "done")).toEqual(["lit", "lit", "empty"]);
  });

  it("期日は 今日 / 済み / 明日 / N 日後 で表す", () => {
    expect(dueLabel({ status: "today", due_date: "2026-11-29" }, today)).toBe("今日");
    expect(dueLabel({ status: "done", due_date: "2026-12-02" }, today)).toBe("済み");
    expect(dueLabel({ status: "later", due_date: "2026-12-02" }, today)).toBe("明日");
    expect(dueLabel({ status: "later", due_date: "2026-12-04" }, today)).toBe("3 日後");
    expect(dueLabel({ status: "later", due_date: "2027-03-01" }, today)).toBe("2027-03-01");
  });

  it("札の名前は教材の題名、教材が無ければ設問文", () => {
    const material = { lesson_id: "l", stage_id: "s", title: "型は形で決まる", type: "slides" };
    expect(trainingTopic({ materials: [material], prompt: "設問" })).toBe("型は形で決まる");
    expect(trainingTopic({ materials: [], prompt: "設問" })).toBe("設問");
    expect(
      trainingTopic({
        materials: [],
        prompt: "設問",
        source: {
          kind: "book",
          book_id: "b",
          book_title: "本",
          chapter_id: "c",
          chapter_title: "章の題",
          chapter_number: 2,
          page: null,
        },
      }),
    ).toBe("章の題");
    expect(
      trainingTopic({
        materials: [],
        prompt: "設問",
        source: { kind: "article", article_id: "a", title: "記事の題" },
      }),
    ).toBe("記事の題");
  });

  it("目安の時間と今日の進み具合", () => {
    expect(estimatedMinutes(0)).toBe(1);
    expect(estimatedMinutes(3)).toBe(3);
    expect(todayProgress({ today_remaining: 2, done_today: 1, mastered_today: 1 })).toEqual({
      done: 2,
      total: 4,
    });
    expect(todayProgress({ today_remaining: 0, done_today: 0, mastered_today: 0 })).toBeNull();
  });

  it("解答の結果で点の灯り方を決める", () => {
    const result = (correct: boolean, counted = true, became_mastered = false) => ({
      correct,
      counted,
      became_mastered,
    });
    expect(answerEffect(result(true, true, true))).toBe("mastered");
    expect(answerEffect(result(true))).toBe("advanced");
    expect(answerEffect(result(false))).toBe("reset");
    expect(answerEffect(result(false, false))).toBe("unchanged");
    expect(streakAfter(1, "advanced")).toBe(2);
    expect(streakAfter(2, "mastered")).toBe(3);
    expect(streakAfter(2, "reset")).toBe(0);
    expect(streakAfter(2, "unchanged")).toBe(2);
  });
});
