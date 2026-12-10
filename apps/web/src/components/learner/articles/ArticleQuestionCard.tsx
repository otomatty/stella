import { ARTICLE_PACKAGE_LIMITS } from "@stella/shared/articles/article-package";
import { useId } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { type EditorQuestion, questionErrors } from "@/lib/article-editor";

const limits = ARTICLE_PACKAGE_LIMITS;

export function ArticleQuestionCard({
  question,
  index,
  total,
  onChange,
  onMove,
  onRemove,
}: {
  question: EditorQuestion;
  index: number;
  total: number;
  onChange: (question: EditorQuestion) => void;
  onMove: (direction: -1 | 1) => void;
  onRemove: () => void;
}) {
  const uid = useId();
  const errors = questionErrors(question);
  const multiple = question.kind === "multiple";

  function setOption(at: number, patch: Partial<EditorQuestion["options"][number]>) {
    onChange({
      ...question,
      options: question.options.map((option, i) => (i === at ? { ...option, ...patch } : option)),
    });
  }

  function setCorrect(at: number, correct: boolean) {
    if (multiple) return setOption(at, { correct });
    onChange({
      ...question,
      options: question.options.map((option, i) => ({ ...option, correct: i === at })),
    });
  }

  function setKind(kind: EditorQuestion["kind"]) {
    if (kind === "single") {
      const first = question.options.findIndex((option) => option.correct);
      onChange({
        ...question,
        kind,
        options: question.options.map((option, i) => ({ ...option, correct: i === first })),
      });
    } else {
      onChange({ ...question, kind });
    }
  }

  return (
    <li className="space-y-3 rounded-xl border border-border bg-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold">
          問 {index + 1} <span className="text-xs font-normal text-ink-3">({question.id})</span>
        </h3>
        <div className="flex flex-wrap gap-1">
          <Button
            size="sm"
            variant="outline"
            disabled={index === 0}
            aria-label={`問 ${index + 1} を上へ`}
            onClick={() => onMove(-1)}
          >
            上へ
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={index === total - 1}
            aria-label={`問 ${index + 1} を下へ`}
            onClick={() => onMove(1)}
          >
            下へ
          </Button>
          <Button
            size="sm"
            variant="outline"
            aria-label={`問 ${index + 1} を消す`}
            onClick={onRemove}
          >
            消す
          </Button>
        </div>
      </div>
      <fieldset className="flex flex-wrap gap-4 text-sm">
        <legend className="sr-only">種類</legend>
        {(
          [
            ["single", "1 つ選ぶ"],
            ["multiple", "すべて選ぶ"],
          ] as const
        ).map(([kind, label]) => (
          <label key={kind} className="flex items-center gap-1.5">
            <input
              type="radio"
              name={`${uid}-kind`}
              checked={question.kind === kind}
              onChange={() => setKind(kind)}
            />
            {label}
          </label>
        ))}
      </fieldset>
      <div>
        <label htmlFor={`${uid}-prompt`} className="mb-1.5 block text-xs font-medium text-ink-2">
          問題文
        </label>
        <Textarea
          id={`${uid}-prompt`}
          value={question.prompt}
          maxLength={limits.maxPromptLength * 2}
          onChange={(event) => onChange({ ...question, prompt: event.target.value })}
        />
      </div>
      <fieldset className="space-y-2">
        <legend className="mb-1.5 text-xs font-medium text-ink-2">
          選択肢 ({limits.minOptions}〜{limits.maxOptions} 個。正解に印を付けます)
        </legend>
        {question.options.map((option, i) => (
          // 選択肢には ID が無く、順番が識別子。
          // biome-ignore lint/suspicious/noArrayIndexKey: 並べ替えのない順序つきの欄。
          <div key={i} className="flex items-center gap-2">
            <input
              type={multiple ? "checkbox" : "radio"}
              name={`${uid}-correct`}
              checked={option.correct}
              aria-label={`選択肢 ${i + 1} は正解`}
              onChange={(event) => setCorrect(i, event.target.checked)}
            />
            <Input
              value={option.label}
              aria-label={`選択肢 ${i + 1}`}
              onChange={(event) => setOption(i, { label: event.target.value })}
            />
            <Button
              size="sm"
              variant="outline"
              disabled={question.options.length <= limits.minOptions}
              aria-label={`選択肢 ${i + 1} を消す`}
              onClick={() =>
                onChange({ ...question, options: question.options.filter((_, at) => at !== i) })
              }
            >
              消す
            </Button>
          </div>
        ))}
        <Button
          size="sm"
          variant="outline"
          disabled={question.options.length >= limits.maxOptions}
          onClick={() =>
            onChange({ ...question, options: [...question.options, { label: "", correct: false }] })
          }
        >
          選択肢を足す
        </Button>
      </fieldset>
      <div>
        <label
          htmlFor={`${uid}-explanation`}
          className="mb-1.5 block text-xs font-medium text-ink-2"
        >
          解説
        </label>
        <Textarea
          id={`${uid}-explanation`}
          value={question.explanation}
          onChange={(event) => onChange({ ...question, explanation: event.target.value })}
        />
      </div>
      {errors.length > 0 && (
        <ul role="alert" className="list-disc space-y-0.5 pl-5 text-sm text-danger">
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}
    </li>
  );
}
