/**
 * 特訓の画面の表示を決める純関数 (#424)。
 * 問題の分け方 (今日 / 今日は済 / 明日以降) は `@stella/shared/srs/training-plan` が決め、
 * ここでは点の灯り方・期日の表示・解答の結果の見せ方だけを決める。
 */

import { MASTERY_STREAK_DAYS } from "@stella/shared/srs/training";
import type {
  SrsAnswerResult,
  SrsQuestionSource,
  SrsTrainingPlanItem,
  SrsTrainingSummary,
} from "@stella/shared/srs/types";
import { addStudyDays } from "@stella/shared/study/activity";

/** 連続正解の点 1 つ。`next` は今日解けば灯る点。 */
export type StreakDot = "lit" | "next" | "empty";

export function streakDots(streakDays: number, status: SrsTrainingPlanItem["status"]): StreakDot[] {
  return Array.from({ length: MASTERY_STREAK_DAYS }, (_, i) => {
    if (i < streakDays) return "lit";
    return i === streakDays && status === "today" ? "next" : "empty";
  });
}

/** 一覧の札の期日。今日 / 済み / 明日 / N 日後。 */
export function dueLabel(item: Pick<SrsTrainingPlanItem, "status" | "due_date">, today: string) {
  if (item.status === "today") return "今日";
  if (item.status === "done") return "済み";
  for (let days = 1; days <= 31; days++) {
    if (addStudyDays(today, days) === item.due_date) return days === 1 ? "明日" : `${days} 日後`;
  }
  return item.due_date;
}

/**
 * 札に出す短い名前。設問文より、教材の題名のほうが何の問題か分かりやすい。
 * 教材が無ければ本の章の題・記事の題、それも無ければ設問文。
 */
export function trainingTopic(
  item: Pick<SrsTrainingPlanItem, "materials" | "prompt"> & { source?: SrsQuestionSource },
) {
  const material = item.materials[0];
  if (material) return material.title;
  if (item.source?.kind === "book") return item.source.chapter_title;
  if (item.source?.kind === "article") return item.source.title;
  return item.prompt;
}

/** 1 問 1 分の目安。 */
export function estimatedMinutes(questions: number) {
  return Math.max(1, questions);
}

/** 今日の進み具合 (解いた数 / 今日の数)。今日の分が無ければ null。 */
export function todayProgress(
  summary: Pick<SrsTrainingSummary, "today_remaining" | "done_today" | "mastered_today">,
) {
  const done = summary.done_today + summary.mastered_today;
  const total = done + summary.today_remaining;
  return total === 0 ? null : { done, total };
}

/**
 * 解答 1 回の結果。
 * - `mastered`: 「できた」になった
 * - `advanced`: 点が 1 つ灯った
 * - `reset`: 間違えて点が消えた
 * - `unchanged`: 今日の分はもう数えてあり、点は変わらない
 */
export type TrainingAnswerEffect = "mastered" | "advanced" | "reset" | "unchanged";

export function answerEffect(
  result: Pick<SrsAnswerResult, "correct" | "counted" | "became_mastered">,
): TrainingAnswerEffect {
  if (!result.counted) return "unchanged";
  if (result.became_mastered) return "mastered";
  return result.correct ? "advanced" : "reset";
}

/** 解答のあとの連続正解の日数。 */
export function streakAfter(streakDays: number, effect: TrainingAnswerEffect) {
  if (effect === "advanced") return Math.min(streakDays + 1, MASTERY_STREAK_DAYS);
  if (effect === "mastered") return MASTERY_STREAK_DAYS;
  if (effect === "reset") return 0;
  return streakDays;
}

export interface TrainingAnswerRecord {
  questionId: string;
  topic: string;
  streakBefore: number;
  effect: TrainingAnswerEffect;
}
