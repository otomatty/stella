import { LEGACY_PROBLEM_PASS_LABEL } from "@stella/shared/tasks/problem-steps";
import { useCallback, useEffect, useRef, useState } from "react";
import { CodeBlock } from "@/components/common/CodeBlock";
import { useRefreshOnReturn } from "@/hooks/useRefreshOnReturn";
import { apiFetch, isApiConfigured } from "@/lib/api-client";
import { type ProblemLesson, problemLockReason } from "@/lib/problem-lesson";
import { cn } from "@/lib/utils";
import { OpenInVscodeButton } from "./OpenInVscodeButton";

/** 問題本文の下に、完了状態といま取れる操作を案内する。 */
export function ProblemLessonHandoff({ taskId, problem, problems }: ProblemLesson) {
  const lockReason = problemLockReason(problem);
  const submitted = problem.state === "submitted";
  const legacyPassed = submitted && problem.resultSource === "legacy-pass";
  const index = problems?.findIndex(({ id }) => id === problem.id) ?? -1;
  const submittedCount = problems?.filter(({ state }) => state === "submitted").length ?? 0;
  const remaining = (problems?.length ?? 0) - submittedCount;
  return (
    <div
      data-testid="lesson-problem-handoff"
      className="mt-8 rounded-lg border border-border bg-card p-4"
    >
      {lockReason ? (
        <div className="text-[13px] text-ink-2">{lockReason}</div>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-3">
            <div className="min-w-48 flex-1">
              <div className="text-[13px] font-semibold">
                {legacyPassed
                  ? LEGACY_PROBLEM_PASS_LABEL
                  : submitted
                    ? "完了"
                    : "VS Code で解いて提出します"}
              </div>
              <div className="mt-1 text-[12px] text-ink-2">
                {submitted
                  ? "VS Code で開いて見直せます"
                  : "確認が通ると、拡張機能の「提出する」から送れます"}
              </div>
            </div>
            <OpenInVscodeButton
              taskId={taskId}
              problemId={problem.id}
              variant={submitted ? "outline" : "accent"}
              label={submitted ? "VS Code で見直す" : undefined}
            />
          </div>
          {submitted && problem.resultSource === "tests" && isApiConfigured() ? (
            <OwnProblemFiles
              key={JSON.stringify([taskId, problem.id])}
              taskId={taskId}
              problemId={problem.id}
              variant="inline"
            />
          ) : null}
          {problems && index >= 0 ? (
            <div className="mt-4">
              <div className="flex gap-1" aria-hidden="true">
                {problems.map((step) => (
                  <span
                    key={step.id}
                    className={cn(
                      "h-[5px] flex-1 rounded-full",
                      step.state === "submitted"
                        ? "bg-success"
                        : step.id === problem.id
                          ? "bg-brand"
                          : "bg-muted",
                    )}
                  />
                ))}
              </div>
              <div className="mt-2 flex justify-between gap-2 text-[12px] text-ink-2">
                <span>
                  この課題の問題 {index + 1} / {problems.length}
                </span>
                <span className="text-right">
                  {submitted
                    ? remaining === 0
                      ? "全問完了"
                      : `あと ${remaining} 問で課題が完了します`
                    : `${submittedCount} 問完了`}
                </span>
              </div>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}

type SubmittedProblemFile = { path: string; text: string | null };

export function OwnProblemFiles({
  taskId,
  problemId,
  variant = "collapsible",
}: {
  taskId: string;
  problemId: string;
  variant?: "collapsible" | "inline";
}) {
  const inline = variant === "inline";
  const [open, setOpen] = useState(false);
  const [files, setFiles] = useState<SubmittedProblemFile[] | null>(null);
  const [carried, setCarried] = useState(false);
  const [failed, setFailed] = useState(false);
  const pending = useRef<AbortController | null>(null);
  const shouldLoad = inline || open;
  const load = useCallback(async () => {
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    const query = new URLSearchParams({ taskId, problemId });
    try {
      const result = await apiFetch<{
        files: SubmittedProblemFile[] | null;
        previousFiles?: SubmittedProblemFile[];
      }>(`/api/tasks/problem-results?${query}`, { signal: controller.signal });
      if (controller.signal.aborted) return;
      setFiles(result.files ?? result.previousFiles ?? []);
      setCarried(result.previousFiles !== undefined);
      setFailed(false);
    } catch {
      if (!controller.signal.aborted) setFailed(true);
    }
  }, [taskId, problemId]);
  useEffect(() => {
    if (!shouldLoad) return;
    void load();
    return () => pending.current?.abort();
  }, [load, shouldLoad]);
  useRefreshOnReturn(() => void load(), { enabled: inline });

  const FileHeading = inline ? "h4" : "h3";
  const content = (
    <>
      {failed && (!inline || files === null) ? (
        <p className="mt-2 text-sm text-ink-2">提出ファイルを読み込めませんでした。</p>
      ) : files === null ? (
        <p className="mt-2 text-sm text-ink-2">読み込み中…</p>
      ) : carried ? (
        <p className="mt-2 text-sm text-ink-2">
          {files.length === 0
            ? "改訂前の一括演習の合格を引き継ぎました。"
            : "改訂前の合格を引き継ぎました。以下は当時の問題に提出したコードです。"}
        </p>
      ) : files.length === 0 ? (
        <p className="mt-2 text-sm text-ink-2">提出ファイルはありません。</p>
      ) : null}
      {files?.map(({ path, text }) => (
        <div key={path} className="mt-3">
          <FileHeading className="text-xs font-medium wrap-anywhere">
            <code>{path}</code>
          </FileHeading>
          {text === null ? (
            <p className="mt-1 text-xs text-ink-2">テキストとして表示できないファイルです。</p>
          ) : (
            <CodeBlock
              code={text}
              filename={path}
              lineNumbers
              className={cn("mt-1", inline && "max-h-[28rem]")}
            />
          )}
        </div>
      ))}
    </>
  );

  return inline ? (
    <section aria-label="自分の提出" className="mt-4">
      <h3 className="text-sm font-semibold">自分の提出</h3>
      {content}
    </section>
  ) : (
    <details
      className="mt-4"
      onToggle={(event) => {
        setFailed(false);
        setOpen(event.currentTarget.open);
      }}
    >
      <summary className="cursor-pointer text-sm font-semibold">自分の提出</summary>
      {content}
    </details>
  );
}
