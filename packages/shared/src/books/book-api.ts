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
  nextChapterId: string | null;
}

export interface BookChapterView {
  book: { id: string; title: string };
  chapter: ChapterHeading & { keyPoints: string[]; summary: string };
  questions: (Pick<BookQuestion, "id" | "kind" | "prompt" | "page"> & {
    options: { label: string }[];
  })[];
  prevChapterId: string | null;
  nextChapterId: string | null;
  progress: BookChapterProgress;
}

export interface BookQuizResult {
  score: number;
  passed: boolean;
  passScore: 70;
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
