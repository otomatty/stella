import { manualCompletionUrl } from "@/lib/manual-completion";
import { useEffect, useId, useRef, useState, useMemo, type ComponentProps } from "react";
import { toast } from "sonner";
import {
  ChevronLeft,
  ThumbsUp,
  ThumbsDown,
  Star,
  MessageCircle,
  Check,
  Info,
  AlertTriangle,
} from "@/lib/icons";
import { NativeSelect } from "@/components/ui/native-select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import type {
  ReviewSuggestion,
  RubricCriterion,
  ReviewVerdict,
  Submission,
} from "@stella/shared/review/types";
import { useSubmission, useSubmissions } from "@/hooks/useSubmissions";
import { isBackendConfigured } from "@/lib/backend";
import { SubmissionConflictError, formatSubmittedAt } from "@/lib/submissions-store";
import { passByLabel } from "@/lib/review-queue";
import { fetchSubmissionById } from "@/lib/submissions-api";
import { cn } from "@/lib/utils";
import { type CodeSegment, highlightSubmission } from "@/lib/submission-highlight";
import { CiRunPanel } from "./CiRunPanel";
import { CommentTemplatePicker } from "./CommentTemplatePicker";

function submissionVersion(submission: { id: string; submittedAt: number }): string {
  return `${submission.id}:${submission.submittedAt}`;
}

/** 壊れていて読めない記録の列名 → 表示名 (#34)。 */
const BROKEN_RECORD_LABELS: Record<string, string> = {
  machine_check: "照合の記録",
  local_result: "手元の実行結果",
  test_hashes: "テストのハッシュ",
  debugging_record: "修正の記録",
  task_snapshot: "提出時の課題文",
};

interface ReviewEditorProps {
  submissionId: string | null;
  setPage: (page: string) => void;
}

export const ReviewEditor = ({ submissionId, setPage }: ReviewEditorProps) => {
  const submission = useSubmission(submissionId);
  const version = submission ? submissionVersion(submission) : null;
  const [loadedDetail, setLoadedDetail] = useState<{ version: string; detail: Submission }>();
  const taskDetail = loadedDetail?.version === version ? loadedDetail.detail : undefined;
  const fileSelectId = useId();
  const [selectedFile, setSelectedFile] = useState("");
  useEffect(() => {
    if (!submission?.taskId || !version) return;
    let current = true;
    void fetchSubmissionById(submission.id)
      .then((detail) => {
        if (current) {
          setLoadedDetail({ version, detail });
          setSelectedFile((prev) =>
            detail.taskFiles?.some((f) => f.path === prev)
              ? prev
              : (detail.taskFiles?.[0]?.path ?? ""),
          );
        }
      })
      .catch(() => {
        if (current) toast.error("提出ファイルを読み出せませんでした");
      });
    return () => {
      current = false;
    };
  }, [submission?.id, submission?.taskId, version]);
  const { finalize } = useSubmissions();

  const [tab, setTab] = useState("comment");
  const [suggestions, setSuggestions] = useState<ReviewSuggestion[]>([]);
  const [rubric, setRubric] = useState<RubricCriterion[]>([]);
  const [verdict, setVerdict] = useState<ReviewVerdict | null>(null);
  const [notes, setNotes] = useState("");
  const [finalizing, setFinalizing] = useState(false);
  const loadedVersionRef = useRef<string | null>(null);

  // 提出が切り替わるとローカルの編集状態を初期化する。
  useEffect(() => {
    if (!submission) {
      loadedVersionRef.current = null;
      return;
    }
    const version = submissionVersion(submission);
    if (loadedVersionRef.current === version) return;
    loadedVersionRef.current = version;
    setTab("comment");
    setSuggestions(submission.aiSuggestions.map((s) => ({ ...s })));
    setRubric(submission.rubric.map((r) => ({ ...r })));
    setNotes(submission.reviewNotes);
    setVerdict(submission.verdict);
  }, [submission]);

  const sourceCode = submission?.taskId
    ? (taskDetail?.taskFiles?.find((file) => file.path === selectedFile)?.text ?? "")
    : (submission?.codeLines.join("\n") ?? "");
  const fallbackLanguage = submission?.taskId ? undefined : "javascript";
  const sourceFilename = submission?.taskId ? selectedFile : "";
  const codeLines = useMemo(
    () => highlightSubmission(sourceCode, sourceFilename, fallbackLanguage),
    [sourceCode, sourceFilename, fallbackLanguage],
  );

  if (!submissionId || !submission) {
    return (
      <div className="p-7 text-center text-ink-3">
        <p className="mb-4">提出物が選択されていません。</p>
        <Button type="button" onClick={() => setPage("review-queue")}>
          キューに戻る
        </Button>
      </div>
    );
  }

  if (submission.reviewSource === "manual")
    return (
      <div className="p-5 space-y-4">
        <Button type="button" variant="outline" onClick={() => setPage("review-queue")}>
          キューに戻る
        </Button>
        <h1 className="text-lg font-semibold">
          {submission.assignmentTitle} · {submission.studentName}
        </h1>
        <p>合格</p>
        {(taskDetail?.reviewNotes ?? submission.reviewNotes) ? (
          <p className="whitespace-pre-wrap break-words text-sm">
            理由: {taskDetail?.reviewNotes ?? submission.reviewNotes}
          </p>
        ) : null}
        {(taskDetail?.stageId ?? submission.stageId) && submission.studentId ? (
          <a
            className="text-brand underline"
            href={manualCompletionUrl(
              (taskDetail?.stageId ?? submission.stageId) as string,
              submission.studentId,
            )}
          >
            完了状態の変更を開く
          </a>
        ) : null}
      </div>
    );

  const setRubricScore = (id: string, score: number) =>
    setRubric((r) => r.map((x) => (x.id === id ? { ...x, score } : x)));

  const totalScore = rubric.reduce((a, r) => a + r.score, 0);
  const maxScore = rubric.reduce((a, r) => a + r.max, 0);
  const pct = maxScore ? Math.round((totalScore / maxScore) * 100) : 0;

  const lineMarks: SubmissionLineMarks = {
    commentedLines: new Set(suggestions.filter((s) => s.adopted === true).map((s) => s.line)),
  };

  // まだ誰も確定していない提出は「確定しなかったときだけ確定」にする (別の講師が先に確定して
  // いれば 409 でキューに戻す)。確定済みの提出の訂正は従来どおり上書きする。
  const testsLocked = submission.reviewSource === "tests";
  // 問題の相談は合格にできない (課題の合格は全問の提出だけ。API も 409)。
  const problemConsult = !testsLocked && Boolean(taskDetail?.localResult?.problemId);
  const handleFinalize = async (v: ReviewVerdict) => {
    if (finalizing || (submission.taskId && !taskDetail)) return;
    setFinalizing(true);
    try {
      let saved: Awaited<ReturnType<typeof finalize>>;
      try {
        saved = await finalize(
          submission.id,
          v,
          {
            reviewNotes: notes,
            aiSuggestions: suggestions,
            rubric,
          },
          { expectUndecided: submission.verdict === null },
        );
      } catch (err) {
        if (err instanceof SubmissionConflictError) {
          toast.error(err.message);
          setPage("review-queue");
          return;
        }
        throw err;
      }
      if (!saved) {
        toast.error("レビューの保存に失敗しました");
        return;
      }
      setVerdict(v);
      const backend = isBackendConfigured();
      toast.success(
        v === "pass"
          ? backend
            ? "合格として確定しました（LMS通知を送信しました）"
            : "合格として確定しました（デモ: 通知はローカルのみ）"
          : v === "resubmit"
            ? backend
              ? "再提出を依頼しました（LMS通知を送信しました）"
              : "再提出を依頼しました"
            : backend
              ? "不合格として確定しました（LMS通知を送信しました）"
              : "不合格として確定しました",
      );
      setPage("review-queue");
    } finally {
      setFinalizing(false);
    }
  };

  // 提出時の課題・実行結果・記録は一覧に載らないので、詳細 (taskDetail) から読む。
  const taskText = taskDetail?.taskSnapshot?.files["README.md"];
  const taskDescription = taskText
    ? new TextDecoder().decode(Uint8Array.from(atob(taskText), (c) => c.charCodeAt(0)))
    : "";

  return (
    <div className="flex flex-col min-h-[calc(100vh-57px)]">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-border bg-card px-4 py-3 sm:px-5 sm:py-3.5 lg:flex-nowrap">
        <button
          type="button"
          onClick={() => setPage("review-queue")}
          className="flex shrink-0 items-center gap-2 whitespace-nowrap cursor-pointer text-ink-3 hover:text-foreground"
        >
          <ChevronLeft size={14} />
          <span className="text-[11.5px]">キューに戻る</span>
        </button>
        <div className="hidden w-px h-5 bg-border mx-1.5 sm:block" />
        <div className="min-w-0 flex-1 basis-[12rem]">
          <div className="break-words text-sm font-semibold">
            {submission.assignmentTitle} · {submission.studentName}
          </div>
          <div className="break-words text-[11.5px] text-ink-3">
            {submission.stageTitle}
            {submission.sectionTitle ? ` / ${submission.sectionTitle}` : ""} · 提出{" "}
            {formatSubmittedAt(submission.submittedAt)} · {submission.attempt}回目
          </div>
        </div>
        <div className="flex w-full flex-wrap items-center gap-2 lg:ml-auto lg:w-auto lg:gap-3">
          {passByLabel(submission) === "テストで確認" ? (
            <Badge variant="success">テストで確認</Badge>
          ) : null}
          {testsLocked ? null : (
            <>
              {/* 狭幅では判定ボタンが同じ行で幅を等分できるようにする。 */}
              <span aria-hidden="true" className="basis-full sm:hidden" />
              <Button
                type="button"
                className="max-sm:flex-1"
                variant="default"
                onClick={() => handleFinalize("resubmit")}
                disabled={finalizing || (!!submission.taskId && !taskDetail)}
                title="総評 (所見を直した文) を添えて再提出にします"
              >
                <ThumbsDown size={13} />
                {submission.verdict === null ? "再提出にする" : "再提出"}
              </Button>
              {problemConsult ? null : (
                <Button
                  type="button"
                  className="max-sm:flex-1"
                  variant="primary"
                  onClick={() => handleFinalize("pass")}
                  disabled={finalizing || (!!submission.taskId && !taskDetail)}
                >
                  <ThumbsUp size={13} />
                  合格として確定
                </Button>
              )}
            </>
          )}
        </div>
      </div>

      <div
        className={cn(
          "grid min-h-0 flex-1 grid-cols-1",
          !testsLocked && "lg:grid-cols-[minmax(0,1fr)_380px]",
        )}
      >
        <div className="min-w-0 overflow-hidden flex flex-col">
          {submission.taskId ? (
            <div className="p-4 sm:p-5 border-b border-border max-h-80 overflow-auto">
              {taskDescription ? (
                <details>
                  <summary>提出時の課題文</summary>
                  <pre className="whitespace-pre-wrap font-sans text-sm">{taskDescription}</pre>
                </details>
              ) : null}
              {!taskDetail ? <p className="text-sm mt-3">提出内容を読み込んでいます</p> : null}
              {taskDetail?.brokenRecords?.length ? (
                // 壊れた記録は空として表示している。合否は講師が提出ファイルを見て決める (#34)。
                <p className="text-sm text-warning mt-1 flex items-center gap-1">
                  <AlertTriangle size={13} />
                  {taskDetail.brokenRecords
                    .map((column) => BROKEN_RECORD_LABELS[column] ?? column)
                    .join("・")}
                  を読めません。提出ファイルを見て判定してください。
                </p>
              ) : null}
              {problemConsult
                ? taskDetail?.machineCheck?.reasons.map((reason) => (
                    <p className="text-sm text-warning" key={reason}>
                      {reason}
                    </p>
                  ))
                : null}
              {taskDetail ? (
                <CiRunPanel
                  check={taskDetail.machineCheck?.ci}
                  claim={taskDetail.localResult?.ci}
                />
              ) : null}
              <p className="whitespace-pre-wrap text-sm mt-3">{submission.explanation}</p>
              {taskDetail?.debuggingRecord
                ? Object.entries(taskDetail.debuggingRecord).map(([key, value]) => (
                    <p key={key} className="whitespace-pre-wrap text-sm">
                      {
                        {
                          reproduction: "再現",
                          expected: "期待と実際",
                          cause: "原因",
                          fix: "修正",
                          regression: "回帰確認",
                        }[key as keyof NonNullable<Submission["debuggingRecord"]>]
                      }
                      : {value}
                    </p>
                  ))
                : null}
              {taskDetail?.localResult?.steps.map((step) => (
                <p className="text-sm" key={step.id}>
                  {step.label}: {step.summary}
                </p>
              ))}
              <label htmlFor={fileSelectId} className="block text-sm mt-3">
                {submission.reviewSource === "tests" ? "問題のファイル" : "提出ファイル"}{" "}
                <NativeSelect
                  id={fileSelectId}
                  value={selectedFile}
                  onChange={(e) => setSelectedFile(e.target.value)}
                  size="sm"
                >
                  {taskDetail?.taskFiles?.map((f) => (
                    <option value={f.path} key={f.path}>
                      {f.path}
                    </option>
                  ))}
                </NativeSelect>
              </label>
            </div>
          ) : submission.explanation ? (
            <p className="p-4 sm:p-5 border-b border-border whitespace-pre-wrap text-sm">
              {submission.explanation}
            </p>
          ) : null}
          <div className="px-4 sm:px-5 py-2.5 border-b border-border bg-card flex flex-wrap items-center gap-1.5">
            <Badge>提出コード</Badge>
            <span className="text-[11.5px] text-ink-3">{codeLines.length}行</span>
          </div>
          <div className="flex-1 overflow-auto py-3.5 font-mono text-[12.5px] leading-[1.6] code-viewer-bg max-lg:max-h-[60vh]">
            {renderCodeLines(codeLines, 1, codeLines.length, lineMarks)}
          </div>
        </div>

        {testsLocked ? null : (
          <aside className="border-t border-border bg-card flex flex-col overflow-hidden lg:border-t-0 lg:border-l lg:max-h-[calc(100vh-57px-64px)]">
            <Tabs value={tab} onValueChange={setTab} className="flex flex-col min-h-0 flex-1">
              <TabsList className="border-b border-border flex px-0 gap-0 m-0">
                {!submission.taskId && rubric.length > 0 ? (
                  <TabTrigger value="rubric" icon={<Star />}>
                    ルーブリック
                  </TabTrigger>
                ) : null}
                <TabTrigger value="comment" icon={<MessageCircle />}>
                  総評
                </TabTrigger>
              </TabsList>

              {!submission.taskId && rubric.length > 0 ? (
                <TabsContent
                  value="rubric"
                  className="mt-0 p-4 sm:p-5 overflow-y-auto flex-1 data-[state=inactive]:hidden"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-xl font-semibold">
                      {totalScore}
                      <span className="text-xs text-ink-3">/{maxScore}</span>
                    </div>
                    <div className="flex-1" />
                    <div className="text-xl font-semibold text-brand">{pct}%</div>
                  </div>
                  <Progress value={pct} tone="brand" className="mb-4" />

                  {rubric.map((r) => (
                    <div
                      key={r.id}
                      className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2.5 border-b border-border last:border-b-0"
                    >
                      <div>
                        <div className="text-[13px] font-medium">{r.name}</div>
                        <div className="text-[11.5px] text-ink-3 mt-0.5">{r.desc}</div>
                      </div>
                      <div className="flex gap-1">
                        {Array.from({ length: r.max }, (_, i) => i + 1).map((n) => (
                          <button
                            key={n}
                            type="button"
                            onClick={() => setRubricScore(r.id, n)}
                            className={cn(
                              "w-[26px] h-[26px] rounded-[4px] grid place-items-center text-[11px] font-semibold",
                              r.score === n
                                ? "bg-brand text-white border border-brand"
                                : "border border-border-2 text-ink-3 bg-card hover:border-brand hover:text-brand",
                            )}
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </TabsContent>
              ) : null}
              <TabsContent
                value="comment"
                className="mt-0 p-4 sm:p-5 overflow-y-auto flex-1 data-[state=inactive]:hidden"
              >
                {isBackendConfigured() ? (
                  <CommentTemplatePicker
                    stageId={submission.stageId}
                    pattern={submission.taskPattern}
                    currentText={notes}
                    onInsert={(body) =>
                      setNotes((prev) => (prev.trim() ? `${prev}\n\n${body}` : body))
                    }
                  />
                ) : null}
                <Label>総評コメント（受講者に通知されます）</Label>
                <Textarea
                  className="min-h-[160px] mb-3"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />

                <Label>判定</Label>
                {problemConsult ? (
                  <p className="text-[12px] text-ink-3">
                    問題の相談は合格にできません。返信は「再提出」で送ります。
                  </p>
                ) : null}
                <div className="flex gap-2 mb-4">
                  {problemConsult ? null : (
                    <Button
                      type="button"
                      variant={verdict === "pass" ? "primary" : "default"}
                      onClick={() => setVerdict("pass")}
                    >
                      <Check size={13} />
                      合格
                    </Button>
                  )}
                  <Button
                    type="button"
                    variant={verdict === "resubmit" ? "primary" : "default"}
                    onClick={() => setVerdict("resubmit")}
                  >
                    再提出
                  </Button>
                  <Button
                    type="button"
                    variant={verdict === "fail" ? "primary" : "default"}
                    onClick={() => setVerdict("fail")}
                  >
                    不合格
                  </Button>
                </div>

                <Button
                  type="button"
                  variant="accent"
                  className="w-full mb-3"
                  onClick={() => verdict && handleFinalize(verdict)}
                  disabled={!verdict || finalizing || (!!submission.taskId && !taskDetail)}
                >
                  レビューを確定
                </Button>

                <div className="flex gap-2.5 items-start bg-brand-soft border border-brand/30 rounded-md px-3.5 py-3 text-[12.5px] text-brand-ink">
                  <Info size={14} />
                  <div>
                    {isBackendConfigured()
                      ? "レビューを確定すると受講者に LMS 通知が送られます（メールは送信しません）。"
                      : "レビューを確定するとローカルに保存されます（デモ）。"}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </aside>
        )}
      </div>
    </div>
  );
};

interface SubmissionLineMarks {
  commentedLines: ReadonlySet<number>;
}

function renderCodeLines(
  lines: CodeSegment[][],
  startLine: number,
  endLine: number,
  marks?: SubmissionLineMarks,
) {
  return (
    <div className="min-w-full w-max">
      {lines.slice(startLine - 1, endLine).map((segments, index) => {
        const line = startLine + index;
        const isCommented = marks?.commentedLines.has(line);
        return (
          <div
            key={line}
            data-submission-line={marks ? line : undefined}
            className={cn(
              "relative flex items-baseline gap-4 px-4 sm:px-5",
              isCommented ? "code-viewer-commented" : "code-viewer-hover",
            )}
          >
            <div
              className={cn(
                "w-[30px] text-right shrink-0 select-none",
                isCommented ? "code-viewer-ln-commented" : "code-viewer-ln",
              )}
            >
              {line}
            </div>
            <code className="flex-1 whitespace-pre">
              {segments.map((segment, tokenIndex) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: トークンの位置が同一性
                <span key={tokenIndex} className={segment.className || undefined}>
                  {segment.text}
                </span>
              ))}
            </code>
            {isCommented ? (
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 code-comment-indicator text-[10px] px-1.5 py-[1px] rounded-lg font-semibold">
                レビュー
              </span>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

/** 狭いサイドパネル用に等幅・小さめにするだけのレイアウトラッパー。配色は共通側。 */
const TabTrigger = (props: ComponentProps<typeof TabsTrigger>) => (
  <TabsTrigger {...props} className="flex-1 justify-center py-2.5 text-xs" />
);
