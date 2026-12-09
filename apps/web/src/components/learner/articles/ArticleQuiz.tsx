import type { ArticleQuizResult, ArticleView } from "@stella/shared/articles/article-api";
import { type FormEvent, useEffect, useId, useRef, useState } from "react";
import { ExplanationMarkdown } from "@/components/learner/ExplanationMarkdown";
import { InlineMarkdown } from "@/components/learner/InlineMarkdown";
import { QuizChoices, toggleChoice } from "@/components/learner/QuizChoices";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ApiClientError } from "@/lib/api-client";
import { type ArticleAnswer, submitArticleQuiz } from "@/lib/articles-api";

function choiceQuestion({ kind, options }: ArticleView["questions"][number]) {
  return {
    kind,
    options: options.map(({ label }, order) => ({ id: String(order), label, order })),
  };
}

export function ArticleQuiz({
  view,
  onReload,
  onMissing,
}: {
  view: ArticleView;
  onReload: () => void;
  onMissing: () => void;
}) {
  const [answers, setAnswers] = useState<ArticleAnswer[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<"updated" | "failed" | null>(null);
  const [result, setResult] = useState<ArticleQuizResult | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const reloadButton = useRef<HTMLButtonElement>(null);
  const request = useRef<AbortController | null>(null);
  const group = useId();
  const headingId = `${group}-heading`;
  const promptId = `${group}-prompt`;
  const legendId = `${group}-legend`;
  const position = answers.length;

  // biome-ignore lint/correctness/useExhaustiveDependencies: 問題と結果を切り替えたら見出しに戻す。
  useEffect(() => {
    heading.current?.focus();
  }, [position, result]);
  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    if (error === "updated") reloadButton.current?.focus();
  }, [error]);

  async function answer(event: FormEvent<HTMLFormElement>, questionId: string) {
    event.preventDefault();
    if (request.current || error === "updated" || selected.length === 0) return;
    const next = [...answers, { questionId, selected: selected.map(Number) }];
    if (next.length < view.questions.length) {
      setAnswers(next);
      setSelected([]);
      return;
    }
    const controller = new AbortController();
    request.current = controller;
    setSaving(true);
    setError(null);
    try {
      const graded = await submitArticleQuiz(view.id, view.contentHash, next, controller.signal);
      if (controller.signal.aborted) return;
      setAnswers(next);
      setResult(graded);
    } catch (error) {
      if (controller.signal.aborted) return;
      if (error instanceof ApiClientError && error.status === 404) {
        onMissing();
      } else {
        setError(error instanceof ApiClientError && error.status === 409 ? "updated" : "failed");
      }
    } finally {
      request.current = null;
      if (!controller.signal.aborted) setSaving(false);
    }
  }

  function retry() {
    setAnswers([]);
    setSelected([]);
    setResult(null);
  }

  if (result) {
    const resultsById = new Map(result.results.map((item) => [item.questionId, item]));
    return (
      <section className="space-y-4">
        <h2 ref={heading} tabIndex={-1} className="flex flex-wrap items-center gap-2 font-semibold">
          結果 · {result.score} 点
          <Badge variant={result.passed ? "success" : "danger"}>
            {result.passed ? "合格" : "不合格"}
          </Badge>
        </h2>
        <p className="text-sm text-ink-3">合格点 {result.passScore} 点</p>
        <ol className="space-y-3">
          {view.questions.map((question, index) => {
            const item = resultsById.get(question.id);
            if (!item) return null;
            return (
              <li
                key={question.id}
                className="space-y-3 rounded-xl border border-border bg-card p-4"
              >
                <h3 className="font-semibold">
                  問 {index + 1} · {item.correct ? "正解" : "不正解"}
                </h3>
                <ExplanationMarkdown bookContent>{question.prompt}</ExplanationMarkdown>
                <QuizChoices
                  question={choiceQuestion(question)}
                  selected={answers[index].selected.map(String)}
                  correctOptionIds={item.correctOptions.map(String)}
                  disabled
                  onToggle={() => undefined}
                />
                <ExplanationMarkdown bookContent className="pt-3">
                  {item.explanation}
                </ExplanationMarkdown>
              </li>
            );
          })}
        </ol>
        <Button variant="primary" onClick={retry}>
          もう一度解く
        </Button>
      </section>
    );
  }

  const question = view.questions[position];
  const { kind, options } = choiceQuestion(question);
  const multiple = kind === "multiple";
  return (
    <form
      className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5"
      onSubmit={(event) => void answer(event, question.id)}
    >
      <h2 id={headingId} ref={heading} tabIndex={-1} className="font-semibold">
        クイズ · 問 {position + 1} / {view.questions.length}
      </h2>
      <div id={promptId}>
        <ExplanationMarkdown bookContent>{question.prompt}</ExplanationMarkdown>
      </div>
      <fieldset
        key={question.id}
        aria-labelledby={`${headingId} ${promptId} ${legendId}`}
        disabled={saving || error === "updated"}
        className="space-y-2"
      >
        <legend id={legendId} className="mb-2 text-sm text-ink-3">
          {multiple ? "当てはまるものをすべて選択" : "答えを 1 つ選択"}
        </legend>
        {options.map((option) => (
          <label
            key={option.id}
            className="flex items-start gap-3 rounded-md border border-border p-3 text-sm"
          >
            <input
              className="mt-0.5 accent-primary"
              type={multiple ? "checkbox" : "radio"}
              name={group}
              checked={selected.includes(option.id)}
              onChange={() =>
                setSelected((previous) => toggleChoice(previous, option.id, multiple))
              }
            />
            <InlineMarkdown>{option.label}</InlineMarkdown>
          </label>
        ))}
      </fieldset>
      {error === "updated" ? (
        <>
          <p role="alert" className="text-sm text-danger">
            記事が更新されました。開き直してください
          </p>
          <Button ref={reloadButton} type="button" onClick={onReload}>
            記事を読み直す
          </Button>
        </>
      ) : (
        <>
          {error === "failed" && (
            <p role="alert" className="text-sm text-danger">
              採点できませんでした。もう一度お試しください
            </p>
          )}
          <Button type="submit" variant="primary" disabled={saving || selected.length === 0}>
            {saving
              ? "採点中"
              : position + 1 === view.questions.length
                ? "回答を送信する"
                : "次の問題へ"}
          </Button>
        </>
      )}
    </form>
  );
}
