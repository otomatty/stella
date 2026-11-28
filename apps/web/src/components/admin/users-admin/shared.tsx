/**
 * UsersAdmin (実データ版 / デモ版 / ダイアログ) で共有する小物。
 */

import { UserAvatar } from "@/components/ui/avatar";
import { userStatusLabel, type UserStatus } from "@stella/shared/admin/user-status";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { AdminUserStageProgress } from "@/lib/admin-users-api";
import type { AvatarTone } from "@/data/types";
import type { ProfileRole, ProfileRow } from "@stella/shared/cms/types";

export const ROLE_LABEL: Record<ProfileRole, string> = {
  student: "受講者",
  admin: "管理者",
};

const AVATAR_TONES: AvatarTone[] = ["c1", "c2", "c3", "c4", "c5", "c6"];

export function toneFromId(id: string): AvatarTone {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h + id.charCodeAt(i)) % AVATAR_TONES.length;
  return AVATAR_TONES[h] ?? "c1";
}

export function ProfileAvatar({
  profile,
  size = "sm",
}: {
  profile: Pick<ProfileRow, "id" | "display_name" | "avatar_url"> &
    Partial<Pick<ProfileRow, "initials">>;
  size?: "sm" | "lg";
}) {
  return (
    <UserAvatar
      size={size}
      src={profile.avatar_url}
      fallback={(profile.initials || profile.display_name.slice(0, 1)).slice(0, 2)}
      tone={toneFromId(profile.id)}
    />
  );
}

export function RoleBadge({ role }: { role: ProfileRole }) {
  const variant = role === "admin" ? "solid" : undefined;
  return <Badge variant={variant}>{ROLE_LABEL[role]}</Badge>;
}

const statusVariant: Record<UserStatus["kind"], BadgeProps["variant"]> = {
  idle: "danger",
  stumble: "warning",
  pending_review: "accent",
  new: "default",
  admin: "default",
  ok: "success",
};

export function UserStatusBadge({ status }: { status: UserStatus }) {
  return (
    <Badge variant={statusVariant[status.kind]} className="text-ink-2">
      {userStatusLabel(status)}
    </Badge>
  );
}

const userDate = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo",
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

export function formatUserDate(value: string | null) {
  return value ? userDate.format(new Date(value)) : "—";
}

export function UserStageProgress({ stage }: { stage: AdminUserStageProgress | null }) {
  if (!stage) return <p className="text-xs text-ink-3">受講中のステージなし</p>;
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between gap-2 text-xs">
        <span className="min-w-0 break-words">{stage.title}</span>
        <span className="shrink-0 tabular-nums text-ink-3">{stage.progress_percent}%</span>
      </div>
      <Progress aria-label={`${stage.title}の進捗`} value={stage.progress_percent} />
    </div>
  );
}
