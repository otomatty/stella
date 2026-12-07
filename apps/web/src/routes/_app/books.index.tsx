import type { BookSummary } from "@stella/shared/books/book-api";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { BookImport } from "@/components/learner/books/BookImport";
import { BooksAccess } from "@/components/learner/books/BooksAccess";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { listMyBooks } from "@/lib/books-api";

export const Route = createFileRoute("/_app/books/")({
  component: BooksPage,
});

function BooksPage() {
  return (
    <BooksAccess>
      <BookList />
    </BooksAccess>
  );
}

function BookList() {
  const [books, setBooks] = useState<BookSummary[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    void listMyBooks(controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) setBooks(data);
      },
      () => {
        if (!controller.signal.aborted) setFailed(true);
      },
    );
    return () => controller.abort();
  }, []);

  return (
    <BookImport
      dropZone={(chooseFile) => (
        <div className="mx-auto max-w-5xl space-y-5">
          <header className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-2xl font-bold">本</h1>
            <Button onClick={chooseFile}>ファイルを選ぶ</Button>
          </header>
          {failed ? (
            <p role="alert">本を読み込めませんでした</p>
          ) : books === null ? (
            <p role="status" className="text-sm text-ink-3">
              本を読み込んでいます
            </p>
          ) : books.length ? (
            <ul className="grid gap-3 sm:grid-cols-2">
              {books.map((book) => (
                <li key={book.id}>
                  <Link
                    to="/books/$bookId"
                    params={{ bookId: book.id }}
                    className="block h-full space-y-1 rounded-xl border border-border bg-card p-4 break-words hover:border-brand focus-visible:outline-2 focus-visible:outline-brand"
                  >
                    <h2 className="font-semibold">{book.title}</h2>
                    {book.authors.length > 0 && (
                      <p className="text-sm text-ink-3">{book.authors.join("、")}</p>
                    )}
                    <div className="flex flex-wrap items-center gap-2 text-sm text-ink-3">
                      <span>
                        {book.passedChapterCount} / {book.chapterCount} 章
                      </span>
                      {!book.nextChapter && <Badge variant="success">読了</Badge>}
                    </div>
                    {book.nextChapter && (
                      <p className="text-sm text-ink-3">次の章 · {book.nextChapter.title}</p>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <ol className="list-decimal space-y-2 rounded-xl border border-border bg-card p-5 pl-10 text-sm">
              <li>
                手元の Claude にスキル <code>stella-book</code> を入れる
              </li>
              <li>
                書籍の PDF から <code>{"<書名>.stellabook.json"}</code> を作る
              </li>
              <li>ここにドロップする</li>
            </ol>
          )}
        </div>
      )}
    />
  );
}
