import type {
  BookChapterView,
  BookDetail,
  BookImportPreview,
  BookQuizResult,
  BookSummary,
} from "@stella/shared/books/book-api";
import { apiFetch, apiFetchRaw, isApiConfigured } from "@/lib/api-client";

const BOOKS = "/api/books";
const bookPath = (bookId: string) => `${BOOKS}/${encodeURIComponent(bookId)}`;
const chapterPath = (bookId: string, chapterId: string) =>
  `${bookPath(bookId)}/chapters/${encodeURIComponent(chapterId)}`;

export interface BookAnswer {
  questionId: string;
  selected: number[];
}

export function fetchBookCapabilities(signal?: AbortSignal): Promise<{ enabled: boolean }> {
  return isApiConfigured()
    ? apiFetch(`${BOOKS}/capabilities`, { signal })
    : Promise.resolve({ enabled: false });
}

export function listMyBooks(signal?: AbortSignal): Promise<BookSummary[]> {
  return apiFetch(`${BOOKS}/mine`, { signal });
}

export function importBook(
  text: string,
  dryRun: true,
  signal?: AbortSignal,
): Promise<BookImportPreview>;
export function importBook(
  text: string,
  dryRun: false,
  signal?: AbortSignal,
): Promise<{ id: string; mode: "create" | "update" }>;
export async function importBook(text: string, dryRun: boolean, signal?: AbortSignal) {
  const response = await apiFetchRaw(`${BOOKS}/import${dryRun ? "?dryRun=1" : ""}`, {
    method: "POST",
    contentType: "application/json",
    body: text,
    signal,
  });
  return response.json();
}

export function fetchBook(bookId: string, signal?: AbortSignal): Promise<BookDetail> {
  return apiFetch(bookPath(bookId), { signal });
}

export function fetchBookChapter(
  bookId: string,
  chapterId: string,
  signal?: AbortSignal,
): Promise<BookChapterView> {
  return apiFetch(chapterPath(bookId, chapterId), { signal });
}

export function submitBookQuiz(
  bookId: string,
  chapterId: string,
  contentHash: string,
  answers: BookAnswer[],
): Promise<BookQuizResult> {
  return apiFetch(`${chapterPath(bookId, chapterId)}/quiz`, {
    method: "POST",
    body: { contentHash, answers },
  });
}

export function setBookReviewEnabled(
  bookId: string,
  reviewEnabled: boolean,
): Promise<{ reviewEnabled: boolean }> {
  return apiFetch(bookPath(bookId), { method: "PATCH", body: { reviewEnabled } });
}

export function deleteBook(bookId: string): Promise<void> {
  return apiFetch(bookPath(bookId), { method: "DELETE" });
}
