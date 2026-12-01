/**
 * 今日の復習と特訓の API 型。
 * 出題は受講者向けサニタイズ済み (is_correct / explanation を含めない)。
 */

import type { LearnerQuizQuestion } from "../cms/types.js";

export type SrsReviewSlot = "morning" | "evening";
export type SrsAnswerMode = "daily" | "training" | "retry" | "relearn";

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
}

export interface SrsTrainingItem {
  question_id: string;
  prompt: string;
  lapses: number;
  last_lapse_at: string | null;
  streak_days: number;
  materials: SrsMaterialLink[];
}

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
}

export interface SrsTrainingSummary extends SrsTrainingCount {
  groups: SrsTrainingGroup[];
  mastered_recent: SrsMasteredItem[];
}

export interface SrsTrainingQuestions {
  questions: SrsTrainingQuestion[];
}
