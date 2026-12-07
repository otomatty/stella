import type { BookChapterView, BookQuizResult } from "@stella/shared/books/book-api";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ExplanationMarkdown } from "@/components/learner/ExplanationMarkdown";
import { QuizChoices, toggleChoice } from "@/components/learner/QuizChoices";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ApiClientError } from "@/lib/api-client";
import { type BookAnswer, submitBookQuiz } from "@/lib/books-api";

export function BookChapterQuiz({
  view,
  onReadAgain,
}: {
  view: BookChapterView;
  onReadAgain: () => void;
}) {
  const { book, chapter, questions } = view;
  const [answers, setAnswers] = useState<BookAnswer[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BookQuizResult | null>(null);
  const [reviewIndex, setReviewIndex] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const reviewHeading = useRef<HTMLHeadingElement>(null);
  const position = Math.min(answers.length, questions.length - 1);
  const question = questions[position];

  // biome-ignore lint/correctness/useExhaustiveDependencies: 問題と結果に切り替わるたびに見出しへフォーカスする。
  useEffect(() => {
    heading.current?.focus();
  }, [position, result]);

  function selectReview(index: number) {
    setReviewIndex(index);
    reviewHeading.current?.focus();
  }

  async function answer() {
    if (saving || selected.length === 0) return;
    const next = [...answers, { questionId: question.id, selected: selected.map(Number) }];
    if (next.length < questions.length) {
      setAnswers(next);
      setSelected([]);
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const graded = await submitBookQuiz(book.id, chapter.id, chapter.contentHash, next);
      setAnswers(next);
      setResult(graded);
    } catch (error) {
      setError(
        error instanceof ApiClientError && error.status === 409
          ? "章が更新されました。開き直してください"
          : "採点できませんでした。もう一度お試しください",
      );
    } finally {
      setSaving(false);
    }
  }

  function retry() {
    setAnswers([]);
    setSelected([]);
    setReviewIndex(0);
    setResult(null);
  }

  return (
    <section className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5">
      {result ? (
        <>
          <h2
            ref={heading}
            tabIndex={-1}
            className="flex flex-wrap items-center gap-2 font-semibold"
          >
            結果 · {result.score} 点
            <Badge variant={result.passed ? "success" : "danger"}>
              {result.passed ? "合格" : "不合格"}
            </Badge>
          </h2>
          <p className="text-sm text-ink-3">合格点 {result.passScore} 点</p>
          <ul aria-label="各問の結果" className="flex flex-wrap gap-2">
            {result.results.map((item, index) => (
              <li key={item.questionId}>
                <Button
                  size="sm"
                  variant={index === reviewIndex ? "primary" : "outline"}
                  aria-pressed={index === reviewIndex}
                  onClick={() => selectReview(index)}
                >
                  問 {index + 1} · {item.correct ? "正解" : "不正解"}
                </Button>
              </li>
            ))}
          </ul>
          <h3 ref={reviewHeading} tabIndex={-1} className="font-semibold">
            問 {reviewIndex + 1} の解説
          </h3>
          <QuestionPrompt question={questions[reviewIndex]} />
          <QuizChoices
            question={choiceQuestion(questions[reviewIndex])}
            selected={answers[reviewIndex].selected.map(String)}
            correctOptionIds={result.results[reviewIndex].correctOptions.map(String)}
            disabled
            onToggle={() => undefined}
          />
          <ExplanationMarkdown bookContent className="pt-3">
            {result.results[reviewIndex].explanation}
          </ExplanationMarkdown>
          {result.results[reviewIndex].page && (
            <p className="break-words text-sm text-ink-3">
              {pageReference(result.results[reviewIndex].page)}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            {reviewIndex + 1 < result.results.length && (
              <Button onClick={() => selectReview(reviewIndex + 1)}>次の問題へ</Button>
            )}
            {result.passed ? (
              result.nextChapterId ? (
                <Button asChild variant="primary">
                  <Link
                    to="/books/$bookId/$chapterId"
                    params={{ bookId: book.id, chapterId: result.nextChapterId }}
                  >
                    次の章へ
                  </Link>
                </Button>
              ) : (
                <Button asChild variant="primary">
                  <Link to="/books/$bookId" params={{ bookId: book.id }}>
                    本に戻る
                  </Link>
                </Button>
              )
            ) : (
              <>
                <Button variant="primary" onClick={retry}>
                  もう一度解く
                </Button>
                <Button variant="outline" onClick={onReadAgain}>
                  要約を読み直す
                </Button>
              </>
            )}
          </div>
        </>
      ) : (
        <>
          <h2 ref={heading} tabIndex={-1} className="font-semibold">
            クイズ · 問 {position + 1} / {questions.length}
          </h2>
          <p className="text-sm text-ink-3">全問に答えると採点します。</p>
          <QuestionPrompt question={question} />
          <QuizChoices
            question={choiceQuestion(question)}
            selected={selected}
            correctOptionIds={null}
            disabled={saving}
            onToggle={(id) =>
              setSelected((previous) => toggleChoice(previous, id, question.kind === "multiple"))
            }
          />
          {error && (
            <p role="alert" className="text-sm text-danger">
              {error}
            </p>
          )}
          <Button
            variant="primary"
            disabled={saving || selected.length === 0}
            onClick={() => void answer()}
          >
            {saving ? "採点中" : "答える"}
          </Button>
        </>
      )}
    </section>
  );
}

function choiceQuestion({ kind, options }: BookChapterView["questions"][number]) {
  return {
    kind,
    options: options.map(({ label }, order) => ({ id: String(order), label, order })),
  };
}

function QuestionPrompt({ question }: { question: BookChapterView["questions"][number] }) {
  return <ExplanationMarkdown bookContent>{question.prompt}</ExplanationMarkdown>;
}

function pageReference(page: string) {
  return /^[0-9]/.test(page) ? `p.${page}` : page;
}
