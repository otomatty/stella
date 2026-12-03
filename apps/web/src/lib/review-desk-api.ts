/**
 * 講師のレビュー画面の API (#34)。staff だけが呼べる (サーバーが確かめる)。
 *
 * 人に回した提出のキューは提出物ストア (`GET /api/submissions`) が持つ。ここは過去のレビューの集計・同じ課題の並べ見・コメント集を呼ぶ。
 */

import type {
  ReviewCommentTemplate,
  ReviewMetrics,
  TaskBoard,
} from "@stella/shared/review/review-desk";
import { apiFetch } from "./api-client";

function queryString(params: Record<string, string | undefined>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) if (value) search.set(key, value);
  const text = search.toString();
  return text ? `?${text}` : "";
}

export async function fetchReviewMetrics(days: number, signal?: AbortSignal) {
  return apiFetch<ReviewMetrics>(`/api/review-desk/metrics?days=${days}`, signal ? { signal } : {});
}

export async function fetchTaskBoard(taskId: string, signal?: AbortSignal) {
  return apiFetch<TaskBoard>(
    `/api/review-desk/task-board${queryString({ taskId })}`,
    signal ? { signal } : {},
  );
}

/** 共通のつまずきを発見教材の待ち行列に回す (下書きは発見教材の画面で作る)。 */
export async function routeToDiscovery(taskId: string, rubricId: string | null) {
  return apiFetch<{ topic: string; stageId: string }>("/api/review-desk/task-board/discovery", {
    method: "POST",
    body: { taskId, rubricId },
  });
}

export async function fetchTemplates(scope: { stageId?: string | null; pattern?: string | null }) {
  const { templates } = await apiFetch<{ templates: ReviewCommentTemplate[] }>(
    `/api/review-templates${queryString({
      stageId: scope.stageId ?? undefined,
      pattern: scope.pattern ?? undefined,
    })}`,
  );
  return templates;
}

export interface TemplateInput {
  stageId?: string | null;
  pattern?: string | null;
  ruleId?: string | null;
  violation: string;
  body: string;
}

export async function createTemplate(input: TemplateInput) {
  const { template } = await apiFetch<{ template: ReviewCommentTemplate }>(
    "/api/review-templates",
    { method: "POST", body: input },
  );
  return template;
}

export async function updateTemplate(id: string, input: Partial<TemplateInput>) {
  const { template } = await apiFetch<{ template: ReviewCommentTemplate }>(
    `/api/review-templates/${encodeURIComponent(id)}`,
    { method: "PATCH", body: input },
  );
  return template;
}

export async function deleteTemplate(id: string) {
  await apiFetch(`/api/review-templates/${encodeURIComponent(id)}`, { method: "DELETE" });
}
