import { useEffect, useId, useRef, useState } from "react";
import { toast } from "sonner";
import { Notice } from "@/components/common/Notice";
import { UserAvatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { listProfiles, type AdminProfileRow } from "@/lib/admin-users-api";
import type { GroupMember, GroupRequest } from "@/lib/admin-groups-api";
import {
  removableMemberIds,
  selectAllState,
  summarizeNames,
  toggleSelectAll,
} from "@/lib/group-member-selection";
import { GroupTime } from "./group-display";

export function GroupMembers({
  members,
  editable,
  request,
  onMembersChanged,
  onPeerNameChanged,
  onHiddenChanged,
}: {
  members: GroupMember[];
  editable: boolean;
  request: GroupRequest;
  onMembersChanged: () => Promise<void>;
  onPeerNameChanged: (id: string, peerName: string | null) => void;
  onHiddenChanged: (id: string, hidden: boolean) => void;
}) {
  const searchId = useId();
  const [search, setSearch] = useState("");
  const [results, setResults] = useState<AdminProfileRow[] | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [reloadFailed, setReloadFailed] = useState(false);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [peerName, setPeerName] = useState("");
  const [peerError, setPeerError] = useState<string | null>(null);
  const [hiddenError, setHiddenError] = useState<string | null>(null);
  const [removeTargets, setRemoveTargets] = useState<{ id: string; name: string }[] | null>(null);
  const selectAllRef = useRef<HTMLInputElement>(null);
  const removeTriggerRef = useRef<HTMLElement | null>(null);
  const memberIds = new Set(members.map((member) => member.id));
  const candidates = results?.filter((profile) => !memberIds.has(profile.id));

  const removable = removableMemberIds(members);
  const allState = selectAllState(selected, removable);
  const hasAdminMember = members.some((member) => member.role === "admin");
  const removeNames = (removeTargets ?? []).map((target) => target.name);
  const removeSummary = summarizeNames(removeNames);

  // biome-ignore lint/correctness/useExhaustiveDependencies: 上限で allState が "some" のまま選択だけ変わるとき、クリックで外れた中間表示を戻す。
  useEffect(() => {
    if (selectAllRef.current) selectAllRef.current.indeterminate = allState === "some";
  }, [allState, selected]);

  useEffect(() => {
    const present = new Set(members.map((member) => member.id));
    setSelected((current) =>
      current.every((id) => present.has(id)) ? current : current.filter((id) => present.has(id)),
    );
  }, [members]);

  async function confirmRemove() {
    if (!removeTargets) return;
    const ids = removeTargets.map((target) => target.id);
    const label =
      ids.length === 1 ? `${removeNames[0]}さんを外しました` : `${ids.length}人を外しました`;
    const ok = await changeMembers("remove", ids, label);
    setRemoveTargets(null);
    if (ok) setSelected((current) => current.filter((id) => !ids.includes(id)));
  }

  async function findLearners() {
    const query = search.trim().toLowerCase();
    if (!query || searching) return;
    setSearching(true);
    setError(null);
    setResults(null);
    try {
      const profiles = await listProfiles();
      setResults(
        profiles.filter(
          (profile) =>
            profile.role === "student" &&
            !profile.disabled &&
            [profile.display_name, profile.email].some((value) =>
              value?.toLowerCase().includes(query),
            ),
        ),
      );
    } catch {
      setError("受講者を検索できませんでした。");
    } finally {
      setSearching(false);
    }
  }

  async function changeMembers(
    change: "add" | "remove",
    ids: string[],
    successMessage?: string,
  ): Promise<boolean> {
    if (busy || reloadFailed || ids.length === 0) return false;
    setBusy(true);
    setError(null);
    try {
      await request("/members", { method: "PATCH", body: { [change]: ids } });
    } catch (err) {
      setError(err instanceof Error ? err.message : "メンバーを更新できませんでした");
      setBusy(false);
      return false;
    }
    if (change === "add") setSelected([]);
    toast.success(
      successMessage ?? (change === "add" ? "メンバーを追加しました" : "メンバーを外しました"),
    );
    await reloadMembers();
    return true;
  }

  async function reloadMembers() {
    setBusy(true);
    try {
      await onMembersChanged();
      setReloadFailed(false);
    } catch {
      setReloadFailed(true);
    } finally {
      setBusy(false);
    }
  }

  async function savePeerName(id: string, value: string | null) {
    if (busy) return;
    setBusy(true);
    setPeerError(null);
    try {
      await request(`/members/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: { peerName: value },
      });
      onPeerNameChanged(id, value);
      setEditing(null);
      toast.success(value === null ? "呼び名を解除しました" : "呼び名を保存しました");
    } catch (err) {
      setPeerError(err instanceof Error ? err.message : "呼び名を変更できませんでした");
    } finally {
      setBusy(false);
    }
  }

  async function saveHidden(id: string, hidden: boolean) {
    if (busy) return;
    setBusy(true);
    setHiddenError(null);
    try {
      await request(`/members/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: { hidden },
      });
      onHiddenChanged(id, hidden);
      toast.success(hidden ? "仲間から隠しました" : "仲間に表示しました");
    } catch (err) {
      setHiddenError(err instanceof Error ? err.message : "表示設定を変更できませんでした");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>
      <CardContent className="space-y-4">
        {editable && (
          <>
            <form
              className="flex flex-wrap items-end gap-3"
              onSubmit={(event) => {
                event.preventDefault();
                void findLearners();
              }}
            >
              <div className="w-full min-w-0 sm:max-w-sm">
                <Label htmlFor={searchId}>追加する受講者を検索</Label>
                <Input
                  id={searchId}
                  type="search"
                  className="min-h-11"
                  placeholder="表示名またはメール"
                  value={search}
                  disabled={searching}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setResults(null);
                  }}
                />
              </div>
              <Button className="min-h-11" type="submit" disabled={searching || !search.trim()}>
                検索
              </Button>
            </form>
            {searching && (
              <p role="status" className="text-sm text-ink-2">
                受講者を検索しています…
              </p>
            )}
            {candidates &&
              (candidates.length === 0 ? (
                <p role="status" className="text-sm text-ink-2">
                  追加できる受講者は見つかりませんでした。
                </p>
              ) : (
                <ul
                  aria-label="受講者の検索結果"
                  className="max-h-64 divide-y divide-border overflow-y-auto rounded-md border border-border"
                >
                  {candidates.map((profile) => (
                    <li
                      key={profile.id}
                      className="flex flex-wrap items-center justify-between gap-2 px-3 py-2"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <UserAvatar
                          src={profile.avatar_url}
                          size="sm"
                          fallback={Array.from(profile.display_name).slice(0, 2).join("")}
                        />
                        <span className="min-w-0 break-all text-sm">
                          {profile.display_name} <span className="text-ink-2">{profile.email}</span>
                        </span>
                      </div>
                      <Button
                        className="min-h-11"
                        type="button"
                        aria-label={`${profile.display_name}を追加`}
                        disabled={busy || reloadFailed}
                        onClick={() => void changeMembers("add", [profile.id])}
                      >
                        追加
                      </Button>
                    </li>
                  ))}
                </ul>
              ))}
            {error && <Notice role="alert">{error}</Notice>}
            {selected.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 rounded-md border border-border bg-sunken px-3 py-2">
                <p role="status" className="mr-auto text-sm font-bold">
                  {selected.length}人を選択中
                </p>
                <Button
                  type="button"
                  className="min-h-11"
                  variant="ghost"
                  disabled={busy}
                  onClick={() => setSelected([])}
                >
                  選択を解除
                </Button>
                <Button
                  type="button"
                  className="min-h-11"
                  variant="outline"
                  disabled={busy || reloadFailed}
                  onClick={(event) => {
                    removeTriggerRef.current = event.currentTarget;
                    setRemoveTargets(
                      selected.map((id) => ({
                        id,
                        name: members.find((member) => member.id === id)?.displayName ?? id,
                      })),
                    );
                  }}
                >
                  {selected.length}人を外す
                </Button>
              </div>
            )}
            {hasAdminMember && (
              <p className="text-sm text-ink-2">
                管理者のメンバーはここから外せません。「自分の参加・離脱」から本人が離脱します。
              </p>
            )}
          </>
        )}
        {reloadFailed && (
          <div className="space-y-2">
            <Notice role="alert">変更は保存しました。一覧の再読み込みに失敗しました</Notice>
            <Button
              type="button"
              className="min-h-11"
              variant="outline"
              disabled={busy}
              onClick={() => void reloadMembers()}
            >
              一覧を再読み込み
            </Button>
          </div>
        )}
        {hiddenError && <Notice role="alert">{hiddenError}</Notice>}
        {members.length === 0 ? (
          <p className="text-sm text-ink-2">メンバーはいません。</p>
        ) : (
          <Table aria-label="グループのメンバー">
            <TableHeader>
              <TableRow>
                {editable && (
                  <TableHead>
                    <label className="inline-flex size-11 items-center justify-center">
                      <input
                        ref={selectAllRef}
                        type="checkbox"
                        className="size-5 accent-primary"
                        aria-label="外せるメンバーをすべて選ぶ"
                        checked={allState === "all"}
                        disabled={busy || removable.length === 0}
                        onChange={() => setSelected(toggleSelectAll(selected, removable))}
                      />
                    </label>
                  </TableHead>
                )}
                {["表示名", "メール", "呼び名", "外部 ID", "参加日（日本時間）"].map((label) => (
                  <TableHead key={label}>{label}</TableHead>
                ))}
                <TableHead>仲間への表示</TableHead>
                {editable && <TableHead>操作</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {members.map((member) => (
                <TableRow key={member.id}>
                  {editable && (
                    <TableCell>
                      {member.role === "admin" ? (
                        "—"
                      ) : (
                        <label className="inline-flex size-11 items-center justify-center">
                          <input
                            type="checkbox"
                            className="size-5 accent-primary"
                            aria-label={`${member.displayName}を外す対象に選ぶ`}
                            checked={selected.includes(member.id)}
                            disabled={
                              busy || (selected.length >= 100 && !selected.includes(member.id))
                            }
                            onChange={(event) =>
                              setSelected(
                                event.target.checked
                                  ? [...selected, member.id]
                                  : selected.filter((id) => id !== member.id),
                              )
                            }
                          />
                        </label>
                      )}
                    </TableCell>
                  )}
                  <TableCell className="max-w-48 break-all font-medium">
                    <div className="flex items-center gap-2">
                      <UserAvatar
                        src={member.avatarUrl}
                        size="sm"
                        fallback={Array.from(member.displayName).slice(0, 2).join("")}
                      />
                      <span>{member.displayName}</span>
                      {member.role === "admin" && <Badge>管理者</Badge>}
                    </div>
                  </TableCell>
                  <TableCell className="max-w-56 break-all">{member.email ?? "—"}</TableCell>
                  <TableCell>
                    {editing === member.id ? (
                      <form
                        className="w-44 space-y-2"
                        onSubmit={(event) => {
                          event.preventDefault();
                          if (peerName.trim()) void savePeerName(member.id, peerName.trim());
                        }}
                      >
                        <Input
                          aria-label={`${member.displayName}の呼び名`}
                          className="min-h-11"
                          value={peerName}
                          maxLength={50}
                          disabled={busy}
                          onChange={(event) => setPeerName(event.target.value)}
                        />
                        <div className="flex flex-wrap gap-1">
                          <Button
                            type="submit"
                            className="min-h-11"
                            disabled={busy || !peerName.trim()}
                          >
                            保存
                          </Button>
                          {member.peerName !== null && (
                            <Button
                              type="button"
                              className="min-h-11"
                              variant="outline"
                              disabled={busy}
                              onClick={() => void savePeerName(member.id, null)}
                            >
                              解除
                            </Button>
                          )}
                          <Button
                            type="button"
                            className="min-h-11"
                            variant="ghost"
                            disabled={busy}
                            onClick={() => setEditing(null)}
                          >
                            キャンセル
                          </Button>
                        </div>
                        {peerError && <Notice role="alert">{peerError}</Notice>}
                      </form>
                    ) : (
                      <div className="flex min-w-0 flex-wrap items-center gap-2">
                        <span className="max-w-40 break-all">{member.peerName ?? "—"}</span>
                        <Button
                          type="button"
                          className="min-h-11"
                          variant="ghost"
                          aria-label={`${member.displayName}の呼び名を編集`}
                          disabled={busy}
                          onClick={() => {
                            setEditing(member.id);
                            setPeerName(member.peerName ?? "");
                            setPeerError(null);
                          }}
                        >
                          編集
                        </Button>
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="max-w-44 break-all">{member.externalId ?? "—"}</TableCell>
                  <TableCell className="whitespace-nowrap">
                    <GroupTime value={member.joinedAt} />
                  </TableCell>
                  <TableCell className="whitespace-nowrap">
                    <div className="flex flex-wrap items-center gap-2">
                      {member.hidden && <Badge>仲間に非表示</Badge>}
                      <Button
                        type="button"
                        className="min-h-11"
                        variant="ghost"
                        aria-label={`${member.displayName}を${member.hidden ? "仲間に表示する" : "仲間から隠す"}`}
                        disabled={busy}
                        onClick={() => void saveHidden(member.id, !member.hidden)}
                      >
                        {member.hidden ? "仲間に表示する" : "仲間から隠す"}
                      </Button>
                    </div>
                  </TableCell>
                  {editable && (
                    <TableCell>
                      {member.role === "admin" ? (
                        "—"
                      ) : (
                        <Button
                          type="button"
                          className="min-h-11"
                          variant="outline"
                          aria-label={`${member.displayName}をグループから外す`}
                          disabled={busy || reloadFailed}
                          onClick={(event) => {
                            removeTriggerRef.current = event.currentTarget;
                            setRemoveTargets([{ id: member.id, name: member.displayName }]);
                          }}
                        >
                          外す
                        </Button>
                      )}
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
      <Dialog
        open={removeTargets !== null}
        onOpenChange={(open) => {
          if (!open && !busy) setRemoveTargets(null);
        }}
      >
        <DialogContent
          className="max-w-md overflow-y-auto"
          onCloseAutoFocus={(event) => {
            const trigger = removeTriggerRef.current;
            if (trigger?.isConnected) {
              event.preventDefault();
              trigger.focus();
            }
          }}
        >
          <DialogHeader>
            <DialogTitle>
              {removeNames.length === 1
                ? `${removeNames[0]}さんをグループから外しますか？`
                : `${removeNames.length}人をグループから外しますか？`}
            </DialogTitle>
            <DialogDescription>
              {removeNames.length > 1 &&
                `${removeSummary.shown.join("、")}${removeSummary.rest > 0 ? `、ほか${removeSummary.rest}人` : ""}を外します。`}
              {removeNames.length <= 1 && "外す前に内容を確かめてください。"}
            </DialogDescription>
          </DialogHeader>
          <ul className="mx-6 list-disc space-y-1 pl-5 text-sm text-ink-2">
            <li>すでに始めたステージは「手動」の割り当てとして残ります</li>
            <li>
              まだ始めていないステージの割り当ては消えます（手動やほかのグループの割り当てがあれば残ります）
            </li>
            <li>呼び名と「仲間に非表示」の設定も消えます</li>
          </ul>
          <DialogFooter>
            <Button
              type="button"
              className="min-h-11"
              variant="outline"
              disabled={busy}
              onClick={() => setRemoveTargets(null)}
            >
              キャンセル
            </Button>
            <Button
              type="button"
              className="min-h-11"
              variant="destructive"
              disabled={busy || reloadFailed}
              onClick={() => void confirmRemove()}
            >
              {busy ? "外しています…" : "外す"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
