import type { BookDetail } from "@stella/shared/books/book-api";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { BookImport } from "@/components/learner/books/BookImport";
import { BooksAccess } from "@/components/learner/books/BooksAccess";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { deleteBook, fetchBook, setBookReviewEnabled } from "@/lib/books-api";
import { bookContinueAction, chapterStatusLabel } from "@/lib/books-view";
import { MoreHorizontal } from "@/lib/icons";

export const Route = createFileRoute("/_app/books/$bookId/")({
  component: BookDetailPage,
});

function BookDetailPage() {
  const { bookId } = Route.useParams();
  return (
    <BooksAccess>
      <BookDetails key={bookId} bookId={bookId} />
    </BooksAccess>
  );
}

const statusVariant = { new: "default", opened: "info", passed: "success" } as const;

function BookDetails({ bookId }: { bookId: string }) {
  const [book, setBook] = useState<BookDetail | null>(null);
  const [failed, setFailed] = useState(false);
  const [revision, setRevision] = useState(0);

  // biome-ignore lint/correctness/useExhaustiveDependencies: 同じ本を取り込み直したら詳細を読み直す。
  useEffect(() => {
    const controller = new AbortController();
    void fetchBook(bookId, controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) setBook(data);
      },
      () => {
        if (!controller.signal.aborted) setFailed(true);
      },
    );
    return () => controller.abort();
  }, [bookId, revision]);

  const action = book && bookContinueAction(book);

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <Link to="/books" className="text-sm text-brand underline">
        本の一覧に戻る
      </Link>
      {failed ? (
        <p role="alert">本を読み込めませんでした</p>
      ) : !book ? (
        <p role="status" className="text-sm text-ink-3">
          本を読み込んでいます
        </p>
      ) : (
        <>
          <header className="flex items-start justify-between gap-3">
            <div className="min-w-0 break-words">
              <h1 className="text-2xl font-bold">{book.title}</h1>
              {book.authors.length > 0 && (
                <p className="mt-1 text-sm text-ink-3">{book.authors.join("、")}</p>
              )}
            </div>
            <BookMenu
              book={book}
              onReviewChanged={(reviewEnabled) => setBook({ ...book, reviewEnabled })}
              onImported={(id) => {
                if (id !== bookId) return;
                setBook(null);
                setRevision((value) => value + 1);
              }}
            />
          </header>
          {action && (
            <Button asChild variant="primary" size="lg">
              <Link to="/books/$bookId/$chapterId" params={{ bookId, chapterId: action.chapterId }}>
                {action.label}
              </Link>
            </Button>
          )}
          <nav aria-label="章ごとの進み具合">
            <ol className="flex flex-wrap gap-2">
              {book.chapters.map((chapter, position) => (
                <li key={chapter.id}>
                  <Link
                    to="/books/$bookId/$chapterId"
                    params={{ bookId, chapterId: chapter.id }}
                    aria-label={`${position + 1} 章 ${chapter.title} ${chapterStatusLabel[chapter.status]}`}
                    className="block rounded-full focus-visible:outline-2 focus-visible:outline-brand"
                  >
                    <Badge
                      variant={statusVariant[chapter.status]}
                      className="min-h-8 rounded-md px-2.5"
                    >
                      {position + 1} · {chapterStatusLabel[chapter.status]}
                    </Badge>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
          <section className="space-y-2">
            <h2 className="font-semibold">章の一覧</h2>
            <ul className="divide-y divide-border rounded-xl border border-border bg-card">
              {book.chapters.map((chapter) => (
                <li key={chapter.id}>
                  <Link
                    to="/books/$bookId/$chapterId"
                    params={{ bookId, chapterId: chapter.id }}
                    className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 p-3 hover:bg-sunken focus-visible:outline-2 focus-visible:outline-brand"
                  >
                    <span className="min-w-0 break-words font-medium">{chapter.title}</span>
                    <span className="flex flex-wrap items-center gap-2 text-sm text-ink-3">
                      {chapter.pages && <span>{chapter.pages}</span>}
                      <Badge variant={statusVariant[chapter.status]}>
                        {chapterStatusLabel[chapter.status]}
                      </Badge>
                      <span>
                        最高点 {chapter.bestScore === null ? "—" : `${chapter.bestScore} 点`}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </div>
  );
}

function BookMenu({
  book,
  onReviewChanged,
  onImported,
}: {
  book: BookDetail;
  onReviewChanged: (enabled: boolean) => void;
  onImported: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);
  const menuTrigger = useRef<HTMLButtonElement>(null);

  async function toggleReview() {
    setSaving(true);
    setError(false);
    try {
      const { reviewEnabled } = await setBookReviewEnabled(book.id, !book.reviewEnabled);
      onReviewChanged(reviewEnabled);
    } catch {
      setError(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <BookImport
        onImported={onImported}
        trigger={(chooseFile) => (
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button ref={menuTrigger} size="icon" aria-label="本の操作">
                <MoreHorizontal aria-hidden="true" size={18} />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" aria-label="本の操作" className="w-64 space-y-3 bg-card">
              <label className="flex items-center gap-2 text-sm font-medium">
                <input
                  type="checkbox"
                  role="switch"
                  checked={book.reviewEnabled}
                  aria-checked={book.reviewEnabled}
                  disabled={saving}
                  aria-describedby="book-review-description"
                  onChange={() => void toggleReview()}
                  className="size-4 accent-primary"
                />
                復習に入れる
              </label>
              <p id="book-review-description" className="text-sm text-ink-3">
                復習に混ぜる機能は準備中です
              </p>
              {error && (
                <p role="alert" className="text-sm text-danger">
                  復習の設定を保存できませんでした
                </p>
              )}
              <div className="flex flex-wrap gap-2 border-t border-border pt-3">
                <Button
                  size="sm"
                  disabled={saving}
                  onClick={() => {
                    chooseFile();
                    setOpen(false);
                  }}
                >
                  ファイルで更新
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  disabled={saving}
                  onClick={() => {
                    setOpen(false);
                    setDeleteOpen(true);
                  }}
                >
                  削除する
                </Button>
              </div>
            </PopoverContent>
          </Popover>
        )}
      />
      {deleteOpen && (
        <DeleteBookDialog
          book={book}
          close={() => setDeleteOpen(false)}
          restoreFocus={() => menuTrigger.current?.focus()}
        />
      )}
    </div>
  );
}

function DeleteBookDialog({
  book,
  close,
  restoreFocus,
}: {
  book: BookDetail;
  close: () => void;
  restoreFocus: () => void;
}) {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [failed, setFailed] = useState(false);

  async function remove() {
    if (deleting || title !== book.title) return;
    setDeleting(true);
    setFailed(false);
    try {
      await deleteBook(book.id);
      await navigate({ to: "/books", replace: true });
    } catch {
      setFailed(true);
      setDeleting(false);
    }
  }

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !deleting) close();
      }}
    >
      <DialogContent
        className="max-w-lg overflow-y-auto"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          restoreFocus();
        }}
      >
        <DialogHeader>
          <DialogTitle className="break-words">「{book.title}」を削除しますか？</DialogTitle>
          <DialogDescription>本の内容と進み具合を削除します。</DialogDescription>
        </DialogHeader>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void remove();
          }}
          className="space-y-3 px-6 pb-4"
        >
          <Label htmlFor="delete-book-title">確認のため、題を入力してください</Label>
          <Input
            id="delete-book-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            disabled={deleting}
            autoComplete="off"
          />
          {failed && (
            <p role="alert" className="text-sm text-danger">
              本を削除できませんでした
            </p>
          )}
          <DialogFooter className="border-t-0 px-0 pb-0">
            <Button type="button" variant="outline" disabled={deleting} onClick={close}>
              キャンセル
            </Button>
            <Button type="submit" variant="destructive" disabled={deleting || title !== book.title}>
              {deleting ? "削除中" : "削除する"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
