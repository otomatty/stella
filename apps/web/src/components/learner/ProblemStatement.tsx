import { useEffect, useState } from "react";
import { type ProblemFigure, statementParts } from "@stella/shared/tasks/problem-figures";
import { apiFetch } from "@/lib/api-client";
import { LessonMarkdown } from "./MarkdownSlides";

interface ProblemKey {
  taskId: string;
  problemId: string;
}

function Figure({ taskId, problemId, figure }: ProblemKey & { figure: ProblemFigure }) {
  const [image, setImage] = useState<string | null>();
  const [expanded, setExpanded] = useState(false);
  const { sha256, alt } = figure;
  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ taskId, problemId, sha256 });
    void apiFetch<{ png: string }>(`/api/tasks/problem-figure?${params}`, {
      signal: controller.signal,
    })
      .then(({ png }) => {
        if (!controller.signal.aborted) setImage(`data:image/png;base64,${png}`);
      })
      .catch(() => {
        if (!controller.signal.aborted) setImage(null);
      });
    return () => controller.abort();
  }, [taskId, problemId, sha256]);
  return (
    <figure className="my-5 min-w-0 max-w-full">
      {image ? (
        <div className="max-h-[65vh] max-w-full overflow-auto rounded-lg border border-border bg-white">
          <img
            src={image}
            alt={alt}
            className="mx-auto block h-auto"
            style={{
              maxWidth: expanded ? "clamp(42rem, 180%, 75rem)" : "100%",
              maxHeight: expanded ? "none" : "22rem",
            }}
            onError={() => setImage(null)}
          />
        </div>
      ) : null}
      <figcaption className="mt-2 text-sm leading-relaxed text-ink-2 wrap-anywhere">
        {image ? (
          <button
            type="button"
            aria-pressed={expanded}
            onClick={() => setExpanded(!expanded)}
            className="mr-3 mb-1 rounded border border-border px-2 py-1 font-medium text-brand-ink hover:bg-sunken focus-visible:outline-ring"
          >
            {expanded ? "元の大きさに戻す" : "図を拡大"}
          </button>
        ) : (
          "図の説明　"
        )}
        <span aria-hidden={image ? true : undefined}>{alt}</span>
      </figcaption>
    </figure>
  );
}

export function ProblemStatement({
  taskId,
  problemId,
  figures,
  children,
}: ProblemKey & {
  figures?: readonly ProblemFigure[];
  children: string;
}) {
  // 図を1文字として本文中の位置を数える。同じ図が隣り合っても拡大状態を共有しない。
  const blocks = [];
  let position = 0;
  for (const part of statementParts(children, figures)) {
    if (typeof part === "string") {
      blocks.push(<LessonMarkdown key={position}>{part}</LessonMarkdown>);
      position += part.length;
    } else {
      blocks.push(
        <Figure
          key={`${taskId}/${problemId}/${part.sha256}/${position}`}
          taskId={taskId}
          problemId={problemId}
          figure={part}
        />,
      );
      position++;
    }
  }
  return blocks;
}
