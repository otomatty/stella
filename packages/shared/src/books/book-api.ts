import type { READING_PASS_SCORE } from "../reading/grading.js";
import type { BookQuestion } from "./book-package.js";

type ChapterLink = { id: string; key: string; title: string };
type ChapterHeading = ChapterLink & { order: number; pages: string | null };

export interface BookChapterProgress {
  status: "new" | "opened" | "passed";
  bestScore: number | null;
}

export interface BookSummary {
  id: string;
  title: string;
  authors: string[];
  chapterCount: number;
  passedChapterCount: number;
  nextChapter: ChapterLink | null;
  /** 次の章が先頭から何番目か (1 始まり)。次の章がなければ省略。 */
  nextChapterNumber?: number;
  /** 最後に章を開いた・合格した日時。まだ開いていなければ null。 */
  lastOpenedAt?: string | null;
  reviewEnabled: boolean;
  updatedAt: string;
}

export interface BookDetail {
  id: string;
  title: string;
  authors: string[];
  isbn: string | null;
  edition: string | null;
  reviewEnabled: boolean;
  revision: number;
  chapters: (ChapterHeading & BookChapterProgress & { questionCount: number })[];
  /** 章順で最初の未合格の章。全章合格なら null。 */
  nextChapterId: string | null;
}

export interface BookChapterView {
  book: { id: string; title: string };
  chapter: ChapterHeading & {
    keyPoints: string[];
    summary: string;
    /** 画面に出した章の版。クイズの送信で返す。 */
    contentHash: string;
  };
  questions: (Pick<BookQuestion, "id" | "kind" | "prompt" | "page"> & {
    options: { label: string }[];
  })[];
  prevChapterId: string | null;
  /** 開いている章のひとつ次。最後の章なら null。 */
  nextChapterId: string | null;
  progress: BookChapterProgress;
}

export interface BookQuizResult {
  score: number;
  passed: boolean;
  passScore: typeof READING_PASS_SCORE;
  results: {
    questionId: string;
    correct: boolean;
    /** 問題に表示した選択肢の 0 始まりの番号。 */
    correctOptions: number[];
    explanation: string;
    page: string | null;
  }[];
  chapterPassedNow: boolean;
  bookCompleted: boolean;
  /** 採点後、章順で最初の未合格の章。全章合格なら null。 */
  nextChapterId: string | null;
}

export interface BookImportPreview {
  mode: "create" | "update";
  title: string;
  chapterCount: number;
  questionCount: number;
  warnings: string[];
  changes?: {
    addedChapters: number;
    removedChapters: number;
    changedChapters: number;
    unchangedChapters: number;
    changedQuestions: number;
  };
}
