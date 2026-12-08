import { useEffect, useState } from "react";
import { fetchBookCapabilities, listMyBooks } from "@/lib/books-api";
import { type BookContinue, pickBookContinue } from "@/lib/home-guide";

/**
 * ホームの「本の続き」に出す、読み途中の本 1 冊。本の利用設定がオフの人、取得に失敗したとき、
 * 読み途中の本がないときは undefined (ホームは今までどおり出す)。
 */
export function useBookContinue(userId: string | null, enabled: boolean): BookContinue | undefined {
  const [result, setResult] = useState<{ userId: string; book: BookContinue | undefined } | null>(
    null,
  );
  useEffect(() => {
    setResult(null);
    if (!userId || !enabled) return;
    const controller = new AbortController();
    const finish = (book: BookContinue | undefined) => {
      if (!controller.signal.aborted) setResult({ userId, book });
    };
    void fetchBookCapabilities(controller.signal)
      .then(({ enabled: booksEnabled }) =>
        booksEnabled ? listMyBooks(controller.signal) : Promise.resolve([]),
      )
      .then(
        (books) => finish(pickBookContinue(books)),
        () => finish(undefined),
      );
    return () => controller.abort();
  }, [userId, enabled]);
  return result?.userId === userId ? result.book : undefined;
}
