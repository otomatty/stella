/**
 * デイリー復習 (SRS) のデータアクセス層。
 * 採点はサーバ側で行い、 正解・解説は解答後にのみ受け取る。
 */

import type {
  SrsAnswerMode,
  SrsAnswerResult,
  SrsTodaySummary,
  SrsTrainingCount,
  SrsTrainingQuestions,
  SrsTrainingSummary,
} from "@stella/shared/srs/types";

import { apiFetch } from "./api-client";

/** 今日の復習キューを取得する。 */
export async function getSrsToday(): Promise<SrsTodaySummary | null> {
  const { review } = await apiFetch<{ review: SrsTodaySummary | null }>("/api/srs/today");
  return review ?? null;
}

/** 復習 1 問を送信してサーバ採点する。 */
export async function submitSrsAnswer(
  questionId: string,
  selectedOptionIds: string[],
  mode: SrsAnswerMode,
): Promise<SrsAnswerResult> {
  const { result } = await apiFetch<{ result: SrsAnswerResult }>("/api/srs/answer", {
    method: "POST",
    body: { question_id: questionId, selected_option_ids: selectedOptionIds, mode },
  });
  if (!result) throw new Error("確認の結果が空でした");
  return result;
}

export function getSrsTraining(signal: AbortSignal): Promise<SrsTrainingSummary> {
  return apiFetch("/api/srs/training", { signal });
}

/** 今日の特訓の出題 (今日の残り)。 */
export function getSrsTrainingToday(signal: AbortSignal): Promise<SrsTrainingQuestions> {
  return apiFetch("/api/srs/training/questions", { signal });
}

export function getSrsTrainingCount(signal: AbortSignal): Promise<SrsTrainingCount> {
  return apiFetch("/api/srs/training/count", { signal });
}
