import { useCallback, useEffect, useSyncExternalStore } from "react";
import type { Submission, ReviewVerdict } from "@stella/shared/review/types";
import { useRefreshOnReturn } from "@/hooks/useRefreshOnReturn";
import {
  listSubmissions,
  getSubmission,
  updateSubmission,
  createSubmission,
  finalizeReview,
  countPending,
  refreshSubmissions,
  subscribeSubmissions,
} from "@/lib/submissions-store";
import { SUBMISSIONS_POLL_MS } from "@/lib/submissions-refresh";
import { hasAiDraft } from "@/lib/ai-draft";
import { isAiChecking, needsHumanReview } from "@/lib/review-queue";

function getServerSnapshot() {
  return listSubmissions();
}

export function useSubmissions() {
  const submissions = useSyncExternalStore(
    subscribeSubmissions,
    getServerSnapshot,
    getServerSnapshot,
  );
  const update = useCallback(
    (id: string, patch: Partial<Submission>): Promise<Submission | undefined> =>
      updateSubmission(id, patch),
    [],
  );

  const finalize = useCallback(
    (
      id: string,
      verdict: ReviewVerdict,
      patch: {
        reviewNotes: string;
        aiSuggestions: Submission["aiSuggestions"];
        rubric: Submission["rubric"];
      },
      options: { expectUndecided?: boolean } = {},
    ): Promise<Submission | undefined> => finalizeReview(id, verdict, patch, options),
    [],
  );

  const create = useCallback(
    (input: Parameters<typeof createSubmission>[0]) => createSubmission(input),
    [],
  );

  const getById = useCallback((id: string) => getSubmission(id), []);

  const pendingCount = submissions.filter(needsHumanReview).length;
  const aiReadyCount = submissions.filter((s) => needsHumanReview(s) && hasAiDraft(s)).length;

  return {
    submissions,
    pendingCount,
    aiReadyCount,
    getById,
    update,
    create,
    finalize,
  };
}

function getZeroPendingCount(): number {
  return 0;
}

export function usePendingReviewCount(enabled: boolean): number {
  const getSnapshot = enabled ? countPending : getZeroPendingCount;
  return useSyncExternalStore(subscribeSubmissions, getSnapshot, getSnapshot);
}

export function useSubmission(submissionId: string | null) {
  const read = useCallback(
    () => (submissionId ? getSubmission(submissionId) : undefined),
    [submissionId],
  );
  return useSyncExternalStore(subscribeSubmissions, read, read);
}

const emptySubmissions: Submission[] = [];

function getEmptySubmissions(): Submission[] {
  return emptySubmissions;
}

/**
 * staff の提出一覧を新しく保つ (#34)。AppShell が staff のときに 1 つだけ使う。
 * - 開いたとき・タブが見えるようになったときに取り直す (直前に読んだばかりなら取りに行かない)。
 * - AI が確認中の提出があるあいだは、タブが見えているときだけ控えめな間隔で取り直す。
 */
export function useSubmissionsAutoRefresh(enabled: boolean): void {
  const getSnapshot = enabled ? getServerSnapshot : getEmptySubmissions;
  const submissions = useSyncExternalStore(subscribeSubmissions, getSnapshot, getSnapshot);
  useEffect(() => {
    if (!enabled) return;
    void refreshSubmissions();
  }, [enabled]);
  useRefreshOnReturn(
    (reason) => void refreshSubmissions(reason === "poll" ? { force: true } : undefined),
    {
      enabled,
      pollMs: submissions.some(isAiChecking) ? SUBMISSIONS_POLL_MS : null,
    },
  );
}

/** 画面 (レビュー・ダッシュボード) を開いたときに提出一覧を取り直す (#34)。 */
export function useRefreshSubmissionsOnOpen(enabled: boolean): void {
  useEffect(() => {
    if (enabled) void refreshSubmissions();
  }, [enabled]);
}
