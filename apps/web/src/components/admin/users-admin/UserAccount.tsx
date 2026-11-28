import { Link, useNavigate } from "@tanstack/react-router";
import { ASSIGNABLE_PROFILE_ROLES, type AssignableProfileRole } from "@stella/shared/admin/types";
import { useState } from "react";
import { toast } from "sonner";
import { Notice } from "@/components/common/Notice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { type AdminUserDetailData, setUserDisabled, setUserRole } from "@/lib/admin-users-api";
import { DeleteUserDialog } from "./DeleteUserDialog";
import { formatUserDate, ROLE_LABEL, RoleBadge } from "./shared";

export function UserAccount({
  profile,
  currentStageId,
  currentUserId,
  onChanged,
}: {
  profile: AdminUserDetailData["profile"];
  currentStageId: string | null;
  currentUserId: string | null;
  onChanged: (fields: Pick<AdminUserDetailData["profile"], "role" | "disabled">) => Promise<void>;
}) {
  const navigate = useNavigate();
  const [roleOpen, setRoleOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = async (change: { role: AssignableProfileRole } | { disabled: boolean }) => {
    setRoleOpen(false);
    if (busy || ("role" in change && change.role === profile.role)) return;
    setBusy(true);
    setError(null);
    try {
      if ("role" in change) {
        await setUserRole(profile.id, change.role);
        toast.success(`${profile.display_name} を「${ROLE_LABEL[change.role]}」に変更しました`);
      } else {
        await setUserDisabled(profile.id, change.disabled);
        toast.success(`${profile.display_name} を${change.disabled ? "無効化" : "有効化"}しました`);
      }
      await onChanged({ role: profile.role, disabled: profile.disabled, ...change });
    } catch (err) {
      setError(err instanceof Error ? err.message : "アカウントの更新に失敗しました");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-4 gap-y-2 text-sm">
        <dt className="text-ink-3">ロール</dt>
        <dd>
          <RoleBadge role={profile.role} />
        </dd>
        <dt className="text-ink-3">状態</dt>
        <dd>
          <Badge variant={profile.disabled ? "danger" : "success"}>
            {profile.disabled ? "無効" : "有効"}
          </Badge>
        </dd>
        <dt className="text-ink-3">グループ</dt>
        <dd className="break-words">
          {profile.groups.map((group) => group.name).join("、") || "—"}
        </dd>
        <dt className="text-ink-3">VS Code の接続</dt>
        <dd>
          {profile.vscode_connected_at ? formatUserDate(profile.vscode_connected_at) : "未接続"}
        </dd>
        <dt className="text-ink-3">登録日</dt>
        <dd>{formatUserDate(profile.created_at)}</dd>
      </dl>
      {profile.id !== currentUserId && (
        <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-3">
          <Popover open={roleOpen} onOpenChange={setRoleOpen}>
            <PopoverTrigger asChild>
              <Button size="sm" disabled={busy}>
                ロールを変える
              </Button>
            </PopoverTrigger>
            <PopoverContent
              aria-label="ロール変更"
              align="start"
              className="w-36 bg-card px-0 py-1"
            >
              {ASSIGNABLE_PROFILE_ROLES.map((role) => (
                <button
                  key={role}
                  type="button"
                  className="flex w-full items-center justify-between px-3 py-1.5 text-left text-sm hover:bg-sunken"
                  aria-pressed={profile.role === role}
                  onClick={() => void update({ role })}
                >
                  {ROLE_LABEL[role]}
                  {profile.role === role && (
                    <span aria-hidden="true" className="text-brand">
                      ✓
                    </span>
                  )}
                </button>
              ))}
            </PopoverContent>
          </Popover>
          {currentStageId && (
            <Button asChild size="sm">
              <Link
                to="/task-manual-completion"
                search={{ userId: profile.id, stageId: currentStageId }}
              >
                課題を手で済みにする
              </Link>
            </Button>
          )}
          <Button
            size="sm"
            disabled={busy}
            onClick={() => void update({ disabled: !profile.disabled })}
          >
            {profile.disabled ? "有効にする" : "無効にする"}
          </Button>
          {profile.role === "student" && (
            <>
              <Button
                size="sm"
                variant="destructive"
                disabled={busy}
                onClick={() => setDeleteOpen(true)}
              >
                削除する…
              </Button>
              <DeleteUserDialog
                profile={profile}
                open={deleteOpen}
                onOpenChange={setDeleteOpen}
                onDeleted={() => navigate({ to: "/admin/users", replace: true })}
              />
            </>
          )}
        </div>
      )}
      {error && (
        <Notice role="alert" className="mt-3">
          {error}
        </Notice>
      )}
    </>
  );
}
