/**
 * ユーザー管理のデータアクセス層 (Issue #22 — Neon / Hono API)。
 *
 * 一覧 / 招待 / ロール変更 / 無効化 / 受講者の削除 をすべて `/api/admin/users/*` (admin 認可) 経由で行う。
 */

import type { UserStatus } from "@stella/shared/admin/user-status";
import type { MentorMemoView } from "@stella/shared/mentoring/weekly-memo";
import type { StudyActivityDay } from "@stella/shared/study/activity";
import type { TaskStatus } from "@stella/shared/tasks/catalog";
import type { SkillProfileMine } from "./skill-map-api";
import type { ProfileRole, ProfileRow } from "@stella/shared/cms/types";
import type { InviteUserInput, InviteUsersResponse } from "@stella/shared/admin/types";

import { apiFetch } from "./api-client";

export type AdminProfileRow = ProfileRow & { disabled: boolean };

export async function listProfiles(
  groupId?: string,
  signal?: AbortSignal,
): Promise<AdminProfileRow[]> {
  const { rows } = await apiFetch<{ rows: ProfileRow[] }>(
    `/api/admin/users${groupId ? `?groupId=${encodeURIComponent(groupId)}` : ""}`,
    signal ? { signal } : undefined,
  );
  return (rows ?? []).map((row) => ({
    ...row,
    disabled: row.disabled ?? false,
  }));
}

export async function inviteUsers(invites: InviteUserInput[]): Promise<InviteUsersResponse> {
  return apiFetch<InviteUsersResponse>("/api/admin/users/invite", {
    method: "POST",
    body: { invites },
  });
}

export async function setUserRole(userId: string, role: ProfileRole): Promise<void> {
  await apiFetch("/api/admin/users/role", {
    method: "POST",
    body: { userId, role },
  });
}

export async function setUserDisabled(userId: string, disabled: boolean): Promise<void> {
  await apiFetch("/api/admin/users/disable", {
    method: "POST",
    body: { userId, disabled },
  });
}

export async function setUserBooksEnabled(userId: string, enabled: boolean): Promise<void> {
  await apiFetch("/api/admin/users/books", { method: "POST", body: { userId, enabled } });
}

/** 受講者を削除する。メールの一致はサーバーが確かめる。 */
export async function deleteUser(
  userId: string,
  confirmEmail: string,
): Promise<{ submissions: number }> {
  const { deleted } = await apiFetch<{
    deleted: { submissions: number };
  }>("/api/admin/users/delete", {
    method: "POST",
    body: { userId, confirmEmail },
  });
  return deleted;
}

export interface AdminUserStageProgress {
  stage_id: string;
  title: string;
  progress_percent: number;
}

interface AdminUserOverview {
  user_id: string;
  level: Omit<SkillProfileMine["level"], "next_level_at"> & { xp_total: number };
  current_stage: AdminUserStageProgress | null;
  days: StudyActivityDay[];
  last_study_date: string | null;
  streak_current: number;
  pending_reviews: number;
  stumble_signals: string[];
  status: UserStatus;
}

export type AdminUserCardData = AdminProfileRow & AdminUserOverview;

export interface AdminUserDetailData {
  profile: Omit<AdminProfileRow, "initials" | "avatar_url"> & {
    /** 旧 API では省略される。 */
    booksEnabled?: boolean;
    groups: { id: string; name: string }[];
    vscode_connected_at: string | null;
    last_login_at: string | null;
  };
  /** 本の中身や冊数は管理者に出さないので、読了した本の項目は無い。 */
  level: Omit<SkillProfileMine, "xp"> & {
    xp: Omit<SkillProfileMine["xp"], "completed_books" | "from_books">;
  };
  streak: { current: number; longest: number };
  active_days_28: number;
  active_days_84: number;
  stages: (AdminUserStageProgress & {
    status: "in_progress" | "completed";
    enrolled_at: string;
    completed_at: string | null;
  })[];
  current_stage: string | null;
  current_stage_tasks: {
    task_id: string;
    title: string;
    unit_title: string;
    state: TaskStatus;
    local_failure_streak: number;
  }[];
  concerns: { signal: string; title: string; body: string; created_at: string }[];
  mentor_memo: MentorMemoView | null;
  status: UserStatus;
}

export type ActivityWeeks = 4 | 12 | 26;

export interface AdminUserActivityHours {
  weeks: ActivityWeeks;
  from: string;
  to: string;
  cells: (Omit<StudyActivityDay, "date"> & {
    weekday: number;
    hour: number;
    events: number;
    score: number;
  })[];
  weekday_totals: number[];
  hour_totals: number[];
  active_days: number;
  midnight_days: number;
  hours_recorded_since: string | null;
}

export async function listUserOverview(groupId?: string, signal?: AbortSignal) {
  const query = groupId ? `?groupId=${encodeURIComponent(groupId)}` : "";
  const [profiles, { rows }] = await Promise.all([
    listProfiles(groupId, signal),
    apiFetch<{ rows: AdminUserOverview[] }>(`/api/admin/users/overview${query}`, { signal }),
  ]);
  const byId = new Map(rows.map((row) => [row.user_id, row]));
  return profiles.flatMap((profile): AdminUserCardData[] => {
    const overview = byId.get(profile.id);
    return overview ? [{ ...profile, ...overview }] : [];
  });
}

export function getAdminUserDetail(userId: string, signal?: AbortSignal) {
  return apiFetch<AdminUserDetailData>(`/api/admin/users/${encodeURIComponent(userId)}`, {
    signal,
  });
}

export function getAdminUserActivityHours(
  userId: string,
  weeks: ActivityWeeks,
  signal?: AbortSignal,
) {
  return apiFetch<AdminUserActivityHours>(
    `/api/admin/users/${encodeURIComponent(userId)}/activity-hours?weeks=${weeks}`,
    { signal },
  );
}
