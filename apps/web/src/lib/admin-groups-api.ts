import type { AdminGroupWeeklyGoal } from "@stella/shared/groups/types";
import { apiFetch, type ApiOptions } from "./api-client";
import type { GroupStage } from "./admin-group-stages";

export const ADMIN_GROUPS = "/api/admin/groups";

export interface GroupSummary {
  id: string;
  name: string;
  kind: "admin" | "integration";
  clientName: string | null;
  memberCount: number;
  stageCount: number;
  shareProgress: boolean;
  shareActivity: boolean;
  allowArticles: boolean;
  updatedAt: string;
}

export interface GroupMember {
  id: string;
  displayName: string;
  avatarUrl: string | null;
  email: string | null;
  peerName: string | null;
  hidden: boolean;
  role: "student" | "admin";
  externalId: string | null;
  joinedAt: string;
}

export interface GroupDetail {
  group: GroupSummary;
  /** 呼び出した管理者自身がメンバーか。 */
  selfMember: boolean;
  members: GroupMember[];
  stages: GroupStage[];
}

export type GroupRequest = <T>(suffix?: string, options?: ApiOptions) => Promise<T>;

export function groupRequest(id: string): GroupRequest {
  return (suffix = "", options) =>
    apiFetch(`${ADMIN_GROUPS}/${encodeURIComponent(id)}${suffix}`, options);
}

export function getAdminGroupWeeklyGoal(
  request: GroupRequest,
  signal: AbortSignal,
): Promise<AdminGroupWeeklyGoal> {
  return request("/weekly-goal", { signal });
}

export function setAdminGroupWeeklyGoal(
  request: GroupRequest,
  target: number | null,
): Promise<AdminGroupWeeklyGoal> {
  return request("/weekly-goal", { method: "PUT", body: { target } });
}

export function setReflectionHidden(submissionId: string, hidden: boolean): Promise<{ ok: true }> {
  return apiFetch(`/api/admin/submissions/${encodeURIComponent(submissionId)}/reflection`, {
    method: "PATCH",
    body: { hidden },
  });
}

/** 管理者が自分自身だけをグループに参加・離脱させる。 */
export function setAdminSelfMembership(
  request: GroupRequest,
  join: boolean,
): Promise<{ ok: true }> {
  return request("/self-membership", { method: join ? "POST" : "DELETE" });
}
