import type { READING_PASS_SCORE } from "../reading/grading.js";
import type { ReadingQuestion } from "../reading/question.js";

export type ArticleProgressStatus = "new" | "opened" | "passed";

export interface ArticleProgress {
  status: ArticleProgressStatus;
  bestScore: number | null;
}

export interface ArticleSummary {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  publishedAt: string;
  progress: ArticleProgress;
  /** 未読の新着 (サイドバーの数と同じ条件)。 */
  isNew: boolean;
}

export interface ArticleUnreadCount {
  count: number;
}

export interface ArticleView {
  id: string;
  title: string;
  summary: string;
  keyPoints: string[];
  body: string;
  tags: string[];
  publishedAt: string;
  updatedAt: string;
  /** 画面に出した記事の版。クイズの送信で返す。 */
  contentHash: string;
  questions: (Pick<ReadingQuestion, "id" | "kind" | "prompt"> & { options: { label: string }[] })[];
  progress: ArticleProgress;
}

export interface ArticleQuizResult {
  score: number;
  passed: boolean;
  passScore: typeof READING_PASS_SCORE;
  results: {
    questionId: string;
    correct: boolean;
    /** 問題に表示した選択肢の 0 始まりの番号。 */
    correctOptions: number[];
    explanation: string;
  }[];
  /** 今回が初めての合格か。 */
  passedNow: boolean;
}

export type ArticleStatus = "draft" | "published" | "withdrawn";

export type ArticleAudience = "app" | "groups";

export interface AdminArticleSummary {
  id: string;
  packageId: string;
  title: string;
  status: ArticleStatus;
  tags: string[];
  questionCount: number;
  revision: number;
  publishedAt: string | null;
  updatedAt: string;
  learnerCount: { opened: number; passed: number };
}

export interface ArticleImportPreview {
  mode: "create" | "update";
  published: boolean;
  title: string;
  questionCount: number;
  bodyLength: number;
  warnings: string[];
  changes?: {
    bodyChanged: boolean;
    keyPointsChanged: boolean;
    addedQuestions: number;
    changedQuestions: number;
    removedQuestions: number;
  };
}
