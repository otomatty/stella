import { LEGACY_PROBLEM_PASS_LABEL } from "@stella/shared/tasks/problem-steps";
import { useEffect, useState } from "react";
import { useIsHandheld } from "@/hooks/useIsHandheld";
import { apiFetch, isApiConfigured } from "@/lib/api-client";
import { type ProblemLesson, problemLockReason } from "@/lib/problem-lesson";
import { cn } from "@/lib/utils";
import { OpenInVscodeButton } from "./OpenInVscodeButton";

/**
 * format 2 の課題文レッスンから、課題を VS Code の学習フォルダーへ配る。
 * レッスンと課題の対応は seed が `tasks.lesson_id` に入れ、課題一覧 API が返す。
 * ボタンは接続コード付きの task URI を開くので、拡張が未接続でも 1 クリックで
 * 接続 → 課題の準備 → 課題文の表示まで進む。課題文でないレッスンでは何も出さない。
 */
export function TaskLessonHandoff({
  taskId,
  problemId,
}: {
  taskId: string | null;
  problemId?: string;
}) {
  const handheld = useIsHandheld();
  if (!taskId) return null;
  return (
    <div
      data-testid="lesson-task-handoff"
      className="mb-5 rounded-lg border border-border p-4 flex flex-wrap items-center gap-3"
    >
      <p className="flex-1 min-w-48 text-[13px] text-ink-2">
        {handheld
          ? "この課題はパソコンの VS Code で進めます。パソコンでこのページを開き、「VS Code で開く」を押してください。"
          : "この課題はパソコンの VS Code で進めます。ボタンを押すと VS Code が起動し、学習フォルダーに課題を準備して課題文を開きます。拡張機能が入っていなければ、VS Code がインストールを尋ねます。準備先に自分のファイルがあるときは上書きしません。"}
      </p>
      <OpenInVscodeButton taskId={taskId} problemId={problemId} />
    </div>
  );
}

/** 問題本文の下に、本人の提出と引き継ぎを区別して、いま取れる操作を案内する。 */
export function ProblemLessonHandoff({ taskId, problem, problems }: ProblemLesson) {
  const lockReason = problemLockReason(problem);
  const submitted = problem.state === "submitted";
  const inherited = submitted && problem.manual;
  const legacyPassed = submitted && problem.resultSource === "legacy-pass";
  const legacyCount =
    problems?.filter(({ resultSource }) => resultSource === "legacy-pass").length ?? 0;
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
                  : inherited
                    ? "以前の学習から引き継ぎました"
                    : submitted
                      ? "提出しました"
                      : "VS Code で解いて提出します"}
              </div>
              <div className="mt-1 text-[12px] text-ink-2">
                {legacyPassed
                  ? "課題の合格を引き継いでいます。VS Code で開いて解き直せます"
                  : inherited
                    ? "管理者が済みにした問題です。VS Code で開いて解き直せます"
                    : submitted
                      ? "手元のテストが通った答えを記録しています"
                      : "確認が通ると、拡張機能の「提出する」から送れます"}
              </div>
            </div>
            <OpenInVscodeButton
              taskId={taskId}
              problemId={problem.id}
              variant={submitted ? "outline" : "accent"}
              label={
                submitted
                  ? inherited || legacyPassed
                    ? "VS Code で開く"
                    : "VS Code で見直す"
                  : undefined
              }
            />
          </div>
          {submitted && !inherited && !legacyPassed && isApiConfigured() ? (
            <OwnProblemFiles
              key={JSON.stringify([taskId, problem.id])}
              taskId={taskId}
              problemId={problem.id}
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
                      ? legacyCount > 0
                        ? "全問済み"
                        : "全問を提出しました"
                      : `あと ${remaining} 問で課題を提出し終えます`
                    : `${submittedCount} 問提出済み`}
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

export function OwnProblemFiles({ taskId, problemId }: { taskId: string; problemId: string }) {
  const [open, setOpen] = useState(false);
  const [files, setFiles] = useState<SubmittedProblemFile[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    const query = new URLSearchParams({ taskId, problemId });
    void apiFetch<{ files: SubmittedProblemFile[] | null }>(`/api/tasks/problem-results?${query}`, {
      signal: controller.signal,
    })
      .then((result) => {
        if (!controller.signal.aborted) setFiles(result.files ?? []);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [taskId, problemId, open]);
  return (
    <details
      className="mt-4"
      onToggle={(event) => {
        setFailed(false);
        setOpen(event.currentTarget.open);
      }}
    >
      <summary className="cursor-pointer text-sm font-semibold">自分の提出</summary>
      {failed ? (
        <p className="mt-2 text-sm text-ink-2">提出ファイルを読み込めませんでした。</p>
      ) : files === null ? (
        <p className="mt-2 text-sm text-ink-2">読み込み中…</p>
      ) : files.length === 0 ? (
        <p className="mt-2 text-sm text-ink-2">提出ファイルはありません。</p>
      ) : null}
      {files?.map(({ path, text }) => (
        <div key={path} className="mt-3">
          <h3 className="text-xs font-medium wrap-anywhere">
            <code>{path}</code>
          </h3>
          {text === null ? (
            <p className="mt-1 text-xs text-ink-2">テキストとして表示できないファイルです。</p>
          ) : (
            <pre className="mt-1 overflow-auto rounded bg-sunken p-3 text-xs">
              <code>{text}</code>
            </pre>
          )}
        </div>
      ))}
    </details>
  );
}
