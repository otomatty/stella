import type {
  BookChapterProgress,
  BookDetail,
  BookImportPreview,
} from "@stella/shared/books/book-api";
import { BOOK_PACKAGE_LIMITS } from "@stella/shared/books/book-package";

export const chapterStatusLabel: Record<BookChapterProgress["status"], string> = {
  new: "まだ",
  opened: "開いた",
  passed: "合格",
};

export function bookContinueAction(book: Pick<BookDetail, "nextChapterId" | "chapters">) {
  if (book.nextChapterId) return { chapterId: book.nextChapterId, label: "続きから" };
  const first = book.chapters[0];
  return first ? { chapterId: first.id, label: "最初から読み直す" } : null;
}

export function bookImportChanges(preview: BookImportPreview): string[] {
  if (!preview.changes) return [];
  const { addedChapters, removedChapters, changedChapters, changedQuestions } = preview.changes;
  return [
    `増える章 ${addedChapters} 件`,
    `消える章 ${removedChapters} 件`,
    `変わる章 ${changedChapters} 件`,
    `変わる問題 ${changedQuestions} 件`,
  ];
}

export function bookFileSizeError(size: number): string | null {
  return size > BOOK_PACKAGE_LIMITS.maxBytes ? "本のファイルは 2,000,000 バイトまでです" : null;
}

export function bookFileJsonError(text: string): string | null {
  try {
    JSON.parse(text);
    return null;
  } catch {
    return "JSON ファイルを読み取れませんでした";
  }
}
