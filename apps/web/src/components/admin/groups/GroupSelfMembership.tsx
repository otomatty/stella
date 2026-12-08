import { useState } from "react";
import { toast } from "sonner";
import { Notice } from "@/components/common/Notice";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { setAdminSelfMembership, type GroupRequest } from "@/lib/admin-groups-api";

/** 管理者が自分自身だけをグループに参加・離脱させる (管理者作成・連携のどちらでも)。 */
export function GroupSelfMembership({
  member,
  request,
  onChanged,
}: {
  member: boolean;
  request: GroupRequest;
  onChanged: () => Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function change(join: boolean) {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      await setAdminSelfMembership(request, join);
    } catch (err) {
      setError(err instanceof Error ? err.message : "所属を変更できませんでした");
      setBusy(false);
      return;
    }
    toast.success(join ? "グループに参加しました" : "グループから抜けました");
    setOpen(false);
    try {
      await onChanged();
    } catch {
      setError("変更は保存しました。一覧の再読み込みに失敗しました");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mb-4 space-y-2">
      <p className="text-sm text-ink-2">
        {member
          ? "あなたはこのグループのメンバーです。受講者の画面に切り替えると、仲間の進捗を見られます。"
          : "管理者は自分自身だけをこのグループに参加させられます。参加すると、同じグループの受講者から仲間として見えます。"}
      </p>
      {member ? (
        <Button
          type="button"
          className="min-h-11"
          variant="outline"
          disabled={busy}
          onClick={() => {
            setError(null);
            setOpen(true);
          }}
        >
          グループから抜ける
        </Button>
      ) : (
        <Button
          type="button"
          className="min-h-11"
          variant="outline"
          disabled={busy}
          onClick={() => void change(true)}
        >
          このグループに参加する
        </Button>
      )}
      {error && !open && <Notice role="alert">{error}</Notice>}
      <Dialog
        open={open}
        onOpenChange={(next) => {
          if (!busy) setOpen(next);
        }}
      >
        <DialogContent className="max-w-md overflow-y-auto">
          <DialogHeader>
            <DialogTitle>グループから抜けますか？</DialogTitle>
            <DialogDescription>
              同じグループの受講者から仲間として見えなくなります。あとで参加し直せます。
            </DialogDescription>
          </DialogHeader>
          {error && (
            <Notice role="alert" className="mx-6">
              {error}
            </Notice>
          )}
          <DialogFooter>
            <Button
              type="button"
              className="min-h-11"
              variant="outline"
              disabled={busy}
              onClick={() => setOpen(false)}
            >
              キャンセル
            </Button>
            <Button
              type="button"
              className="min-h-11"
              variant="destructive"
              disabled={busy}
              onClick={() => void change(false)}
            >
              抜ける
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
