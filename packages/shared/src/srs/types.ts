/**
 * 今日の復習と特訓の API 型。
 * 出題は受講者向けサニタイズ済み (is_correct / explanation を含めない)。
 */

import type { LearnerQuizQuestion } from "../cms/types.js";

export type SrsReviewSlot = "morning" | "evening";
export type SrsAnswerMode = "daily" | "training" | "retry" | "relearn";

/**
 * 特訓中の問題の、今日の扱い (#424)。
 * - `today`: 期日が今日までで、今日はまだ解いていない
 * - `done`: 今日の復習か特訓で、今日の分を解いた
 * - `later`: 期日が明日以降
 */
export type TrainingDayStatus = "today" | "done" | "later";

export interface SrsTrainingQuestion extends LearnerQuizQuestion {
  in_training: boolean;
}

export interface SrsTodayQuestion extends SrsTrainingQuestion {
  relearn: boolean;
}

/**
 * `GET /api/srs/today` の戻り値。
 * API は SrsTodayQuestion を返す。既存の画面はクイズと共通の設問型で並べ替える。
 */
export interface SrsTodaySummary<
  Question extends LearnerQuizQuestion = LearnerQuizQuestion &
    Partial<Pick<SrsTodayQuestion, "in_training" | "relearn">>,
> {
  questions: Question[];
  /** 朝・夜の復習と夜の解き直しの解答数。 */
  answered_today: number;
  /** due (期日切れ) カードの総数 (上限適用前)。 */
  due_total: number;
  /** アプリ基準 TZ での今日 (`YYYY-MM-DD`)。 */
  today: string;
  slot: SrsReviewSlot;
  slot_ends_at: string;
  next_slot_starts_at: string;
  answered_in_slot: number;
  slot_max: number;
  training_total: number;
}

export interface SrsMaterialLink {
  lesson_id: string;
  stage_id: string;
  title: string;
  type: string;
}

/** `POST /api/srs/answer` の戻り値 (1 問ごとの即時フィードバック)。 */
export interface SrsAnswerResult {
  question_id: string;
  correct: boolean;
  correct_option_ids: string[];
  explanation: string | null;
  /** カードの次回出題日 (`YYYY-MM-DD`)。 */
  due_date: string;
  interval_days: number;
  materials: SrsMaterialLink[];
  in_training: boolean;
  became_mastered: boolean;
  /**
   * この解答でカードを進めたか。カードを進めるのは、復習と特訓を合わせて 1 学習日に 1 回まで。
   * 解き直し (`retry` / `relearn`) と、同じ日の 2 回目以降は false。
   */
  counted: boolean;
}

export interface SrsTrainingItem {
  question_id: string;
  prompt: string;
  lapses: number;
  last_lapse_at: string | null;
  streak_days: number;
  materials: SrsMaterialLink[];
}

/** 特訓中の問題 1 つ。`GET /api/srs/training` の `items`。 */
export interface SrsTrainingPlanItem {
  question_id: string;
  prompt: string;
  quiz_lesson_id: string;
  quiz_lesson_title: string;
  stage_id: string;
  stage_title: string;
  lapses: number;
  /** 別の学習日に続けて正解した日数。`MASTERY_STREAK_DAYS` で「できた」になる。 */
  streak_days: number;
  /** 次に出す日 (`YYYY-MM-DD`)。 */
  due_date: string;
  /** 今日の復習か特訓で、今日の分を解いたか。 */
  reviewed_today: boolean;
  status: TrainingDayStatus;
  materials: SrsMaterialLink[];
}

/** @deprecated 確認クイズごとのまとまり。古い画面のために残す (#424 の PR3 で削除)。 */
export interface SrsTrainingGroup {
  quiz_lesson_id: string;
  quiz_lesson_title: string;
  stage_id: string;
  stage_title: string;
  materials: SrsMaterialLink[];
  items: SrsTrainingItem[];
}

export interface SrsMasteredItem {
  question_id: string;
  prompt: string;
  mastered_at: string;
  stage_title: string;
}

export interface SrsTrainingCount {
  training_total: number;
  mastered_total: number;
  /** 今日まだ解いていない、期日が今日までの特訓中の問題の数 (サイドバーのバッジ)。 */
  today_remaining: number;
}

export interface SrsTrainingSummary extends SrsTrainingCount {
  /** アプリ基準 TZ での今日 (`YYYY-MM-DD`)。 */
  today: string;
  /** 今日 → 今日は済 → 明日以降 (期日の順) に並べた特訓中の問題。 */
  items: SrsTrainingPlanItem[];
  /** 今日の分を解き、まだ特訓中の問題の数。 */
  done_today: number;
  /** 今日の分を解いて「できた」になった問題の数。 */
  mastered_today: number;
  /** 明日が期日の特訓中の問題の数。 */
  tomorrow_total: number;
  /** 今週 (日本時間の月曜始まり) に「できた」になった問題の数。 */
  mastered_this_week: number;
  /** @deprecated `items` を使う。古い画面のために残す (#424 の PR3 で削除)。 */
  groups: SrsTrainingGroup[];
  mastered_recent: SrsMasteredItem[];
}

export interface SrsTrainingQuestions {
  questions: SrsTrainingQuestion[];
}
