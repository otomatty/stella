import type { BookChapterView } from "@stella/shared/books/book-api";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { BookChapterQuiz } from "@/components/learner/books/BookChapterQuiz";
import { BooksAccess } from "@/components/learner/books/BooksAccess";
import { ExplanationMarkdown } from "@/components/learner/ExplanationMarkdown";
import { InlineMarkdown } from "@/components/learner/InlineMarkdown";
import { Button } from "@/components/ui/button";
import { fetchBookChapter } from "@/lib/books-api";

export const Route = createFileRoute("/_app/books/$bookId/$chapterId")({
  component: ChapterPage,
});

function ChapterPage() {
  const { bookId, chapterId } = Route.useParams();
  return (
    <BooksAccess>
      <Chapter key={JSON.stringify([bookId, chapterId])} bookId={bookId} chapterId={chapterId} />
    </BooksAccess>
  );
}

function Chapter({ bookId, chapterId }: { bookId: string; chapterId: string }) {
  const [view, setView] = useState<BookChapterView | null>(null);
  const [failed, setFailed] = useState(false);
  const [quiz, setQuiz] = useState(false);
  const summary = useRef<HTMLHeadingElement>(null);
  const returnToSummary = useRef(false);

  useEffect(() => {
    const controller = new AbortController();
    void fetchBookChapter(bookId, chapterId, controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) setView(data);
      },
      () => {
        if (!controller.signal.aborted) setFailed(true);
      },
    );
    return () => controller.abort();
  }, [bookId, chapterId]);

  useEffect(() => {
    if (!quiz && returnToSummary.current) {
      summary.current?.focus();
      returnToSummary.current = false;
    }
  }, [quiz]);

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link
        to="/books/$bookId"
        params={{ bookId }}
        className="break-words text-sm text-brand underline"
      >
        {view?.book.title ?? "本に戻る"}
      </Link>
      {failed ? (
        <p role="alert">章を読み込めませんでした</p>
      ) : !view ? (
        <p role="status" className="text-sm text-ink-3">
          章を読み込んでいます
        </p>
      ) : (
        <>
          <header className="space-y-1 break-words">
            <h1 className="text-2xl font-bold">{view.chapter.title}</h1>
            {view.chapter.pages && <p className="text-sm text-ink-3">{view.chapter.pages}</p>}
          </header>
          {quiz ? (
            <BookChapterQuiz
              view={view}
              onReadAgain={() => {
                returnToSummary.current = true;
                setQuiz(false);
              }}
            />
          ) : (
            <>
              <section className="space-y-2 rounded-xl border border-border bg-card p-4 sm:p-5">
                <h2 className="font-semibold">要点</h2>
                <ul className="list-disc space-y-1 break-words pl-5">
                  {[...new Set(view.chapter.keyPoints)].map((point) => (
                    <li key={point}>
                      <InlineMarkdown>{point}</InlineMarkdown>
                    </li>
                  ))}
                </ul>
              </section>
              <section className="space-y-2">
                <h2 ref={summary} tabIndex={-1} className="font-semibold">
                  要約
                </h2>
                <ExplanationMarkdown bookContent>{view.chapter.summary}</ExplanationMarkdown>
              </section>
              <Button variant="primary" onClick={() => setQuiz(true)}>
                クイズに進む
              </Button>
            </>
          )}
          <nav
            aria-label="前後の章"
            className="flex flex-wrap justify-between gap-3 border-t border-border pt-4"
          >
            {view.prevChapterId && (
              <Link
                to="/books/$bookId/$chapterId"
                params={{ bookId, chapterId: view.prevChapterId }}
                className="text-sm text-brand underline"
              >
                前の章
              </Link>
            )}
            {view.nextChapterId && (
              <Link
                to="/books/$bookId/$chapterId"
                params={{ bookId, chapterId: view.nextChapterId }}
                className="ml-auto text-sm text-brand underline"
              >
                次の章
              </Link>
            )}
          </nav>
        </>
      )}
    </div>
  );
}
