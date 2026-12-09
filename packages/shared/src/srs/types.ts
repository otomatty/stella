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

/** 復習の問題の出どころ。ステージの確認クイズ・本の章・記事。 */
export type SrsQuestionSource =
  | { kind: "stage"; stage_id: string; stage_title: string }
  | {
      kind: "book";
      book_id: string;
      book_title: string;
      chapter_id: string;
      chapter_title: string;
      /** `book_chapters.order + 1`。 */
      chapter_number: number;
      page: string | null;
    }
  | { kind: "article"; article_id: string; title: string };

export interface SrsTrainingQuestion extends LearnerQuizQuestion {
  in_training: boolean;
  /** API は常に入れる。古い応答にはない。 */
  source?: SrsQuestionSource;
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
    Partial<Pick<SrsTodayQuestion, "in_training" | "relearn" | "source">>,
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

/** 出題の ID。本と記事の問題は `card:<review_cards.id>`、ステージの問題は `quiz_questions.id`。 */
export const SRS_CARD_QUESTION_PREFIX = "card:";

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
  /** ステージのレッスン。本と記事の問題では空で、見直す先は `source` から作る。 */
  materials: SrsMaterialLink[];
  source: SrsQuestionSource;
  in_training: boolean;
  became_mastered: boolean;
  /**
   * この解答でカードを進めたか。カードを進めるのは、復習と特訓を合わせて 1 学習日に 1 回まで。
   * 解き直し (`retry` / `relearn`) と、同じ日の 2 回目以降は false。
   */
  counted: boolean;
}

/** 特訓中の問題 1 つ。`GET /api/srs/training` の `items`。 */
export interface SrsTrainingPlanItem {
  question_id: string;
  prompt: string;
  /** 本と記事の問題では null。 */
  quiz_lesson_id: string | null;
  quiz_lesson_title: string | null;
  stage_id: string | null;
  stage_title: string | null;
  source: SrsQuestionSource;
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
}

export interface SrsTrainingQuestions {
  questions: SrsTrainingQuestion[];
}
