import type { READING_PASS_SCORE } from "../reading/grading.js";
import type { ReadingQuestion } from "../reading/question.js";
import type { ArticleContent } from "./article-package.js";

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
  /** 作者の表示名。作者のいない記事は null。 */
  authorName: string | null;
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
  /** 下書きなど、まだ公開していない記事は null。 */
  publishedAt: string | null;
  updatedAt: string;
  status: ArticleStatus;
  /** 作者の表示名。作者のいない記事は null。 */
  authorName: string | null;
  /** 画面に出した記事の版。クイズの送信で返す。 */
  contentHash: string;
  questions: (Pick<ReadingQuestion, "id" | "kind" | "prompt"> & { options: { label: string }[] })[];
  progress: ArticleProgress;
  /** 閲覧者が作者か。作者の閲覧は進み具合を記録しない。 */
  isAuthor: boolean;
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

/** 作者の投稿の上限 (docs/articles.md 4.4 節)。 */
export const ARTICLE_AUTHOR_LIMITS = {
  /** 下書きと取り下げの記事の合計。 */
  maxUnpublished: 20,
  /** 日本時間の 1 日に初めて公開できる本数。 */
  maxPublishPerDay: 5,
} as const;

/** 1 日に XP が付く、他人の記事の合格の本数 (日本時間)。 */
export const ARTICLE_XP_DAILY_MAX = 3;

export interface AuthorArticleSummary {
  id: string;
  title: string;
  status: ArticleStatus;
  audience: ArticleAudience;
  groupIds: string[];
  publishedAt: string | null;
  updatedAt: string;
  revision: number;
  withdrawnByAdmin: boolean;
  withdrawReason: string | null;
}

export interface ArticleAudienceGroup {
  id: string;
  name: string;
  /** 自分が隠したメンバーか。 */
  hidden: boolean;
}

/** 作者の編集画面に返す内容。正解を含む。 */
export interface ArticleEditView extends ArticleContent {
  id: string;
  status: ArticleStatus;
  audience: ArticleAudience;
  groupIds: string[];
  revision: number;
  withdrawnByAdmin: boolean;
  withdrawReason: string | null;
}

export interface ArticleCreateRequest {
  content: unknown;
  audience?: ArticleAudience;
  groupIds?: string[];
}

export interface ArticleSaveRequest {
  /** 読み込んだときの版。現行と違えば 409。 */
  revision: number;
  content?: unknown;
  audience?: ArticleAudience;
  groupIds?: string[];
  status?: ArticleStatus;
  /** 「本文は自分の言葉で書きました」の確認。下書きから公開するときに必要。 */
  ownWords?: boolean;
}

export interface ArticleSaveResult {
  id: string;
  revision: number;
  status: ArticleStatus;
}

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
