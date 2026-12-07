import type { AdminGroupWeeklyGoal } from "@stella/shared/groups/types";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { toast } from "sonner";
import { Notice } from "@/components/common/Notice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  getAdminGroupWeeklyGoal,
  type GroupRequest,
  setAdminGroupWeeklyGoal,
} from "@/lib/admin-groups-api";
import {
  createGoalResponseGate,
  formatGoalWeek,
  isWeeklyGoalTarget,
} from "@/lib/group-weekly-goal";

export function GroupWeeklyGoalAdmin({
  request,
  refreshKey = 0,
}: {
  request: GroupRequest;
  refreshKey?: number;
}) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [goal, setGoal] = useState<AdminGroupWeeklyGoal | null>();
  const [value, setValue] = useState("");
  const [saving, setSaving] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [gate] = useState(() => createGoalResponseGate());
  const valueSynced = useRef(false);
  const mountedKey = useRef(refreshKey);
  const savingRef = useRef(false);
  const refreshPending = useRef(false);
  const refreshAbort = useRef<AbortController | null>(null);
  const target = Number(value);
  const valid = isWeeklyGoalTarget(target);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const ticket = gate.start();
    void getAdminGroupWeeklyGoal(request, signal).then(
      (data) => {
        if (signal.aborted || !gate.accept(ticket)) return;
        setGoal(data);
        setValue(data.target === null ? "" : String(data.target));
        valueSynced.current = true;
      },
      () => {
        if (!signal.aborted && gate.acceptFailure(ticket)) setGoal(null);
      },
    );
    return () => controller.abort();
  }, [request, gate]);

  // 件数の取り直し。入力欄には触れず、失敗しても今の表示を残す。
  const refresh = useCallback(() => {
    refreshAbort.current?.abort();
    const controller = new AbortController();
    refreshAbort.current = controller;
    const { signal } = controller;
    const ticket = gate.start();
    void getAdminGroupWeeklyGoal(request, signal).then(
      (data) => {
        if (signal.aborted || !gate.accept(ticket)) return;
        setGoal(data);
        if (!valueSynced.current) {
          setValue(data.target === null ? "" : String(data.target));
          valueSynced.current = true;
        }
      },
      () => {
        // 失敗しても今の表示を残す。
      },
    );
  }, [request, gate]);

  // 外から取り直しを頼まれたとき。保存中は始めず、保存が終わってから 1 回行う。
  useEffect(() => {
    if (mountedKey.current === refreshKey) return;
    mountedKey.current = refreshKey;
    if (savingRef.current) {
      refreshPending.current = true;
      return;
    }
    refresh();
  }, [refreshKey, refresh]);

  useEffect(() => () => refreshAbort.current?.abort(), []);

  async function save(target: number | null) {
    if (savingRef.current || (target !== null && !isWeeklyGoalTarget(target))) return;
    savingRef.current = true;
    setSaving(true);
    try {
      const data = await setAdminGroupWeeklyGoal(request, target);
      gate.acceptSave();
      setGoal(data);
      setValue(data.target === null ? "" : String(data.target));
      valueSynced.current = true;
      setConfirmOpen(false);
      toast.success(target === null ? "週次目標を解除しました" : "週次目標を保存しました");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "週次目標を更新できませんでした");
    } finally {
      savingRef.current = false;
      setSaving(false);
      if (refreshPending.current) {
        refreshPending.current = false;
        refresh();
      }
    }
  }

  return (
    <section aria-labelledby={id} className="space-y-3 border-t border-border pt-5">
      <h3 id={id} className="font-semibold">
        週次目標
      </h3>
      <p className="text-sm text-ink-2">
        グループ全体で、今週に課題に何件合格するかの目標です。設定した目標は翌週以降も適用されます。数えるのはグループのステージの課題だけです。
      </p>
      {goal === undefined && (
        <div role="status" aria-busy="true">
          <span className="sr-only">週次目標を読み込んでいます</span>
          <Skeleton className="h-16 w-full" />
        </div>
      )}
      {goal === null && <Notice role="alert">週次目標を読み込めませんでした</Notice>}
      {goal && (
        <>
          <div className="flex flex-wrap items-end gap-3">
            <form
              className="flex items-end gap-3"
              onSubmit={(event) => {
                event.preventDefault();
                if (valid) void save(target);
              }}
            >
              <div>
                <Label htmlFor={`${id}-target`}>今週の目標 (件)</Label>
                <Input
                  ref={input}
                  id={`${id}-target`}
                  type="number"
                  className="min-h-11 w-32"
                  min={1}
                  max={1000}
                  step={1}
                  required
                  value={value}
                  disabled={saving}
                  onChange={(event) => setValue(event.target.value)}
                />
              </div>
              <Button className="min-h-11" type="submit" disabled={saving || !valid}>
                保存
              </Button>
            </form>
            <Dialog
              open={confirmOpen}
              onOpenChange={(open) => {
                if (!saving) setConfirmOpen(open);
              }}
            >
              {goal.target !== null && (
                <DialogTrigger asChild>
                  <Button type="button" className="min-h-11" variant="outline" disabled={saving}>
                    目標をやめる
                  </Button>
                </DialogTrigger>
              )}
              <DialogContent
                className="max-w-md"
                onCloseAutoFocus={(event) => {
                  if (goal.target === null) {
                    event.preventDefault();
                    input.current?.focus();
                  }
                }}
              >
                <DialogHeader>
                  <DialogTitle>目標をやめますか？</DialogTitle>
                  <DialogDescription>今週から目標を出さなくなります。</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button
                    type="button"
                    className="min-h-11"
                    variant="outline"
                    disabled={saving}
                    onClick={() => setConfirmOpen(false)}
                  >
                    キャンセル
                  </Button>
                  <Button
                    type="button"
                    className="min-h-11"
                    variant="destructive"
                    disabled={saving}
                    onClick={() => void save(null)}
                  >
                    目標をやめる
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
          {goal.target !== null && (
            <p className="flex flex-wrap items-center gap-2 text-sm">
              <span>今週の進み具合</span>
              <strong className="tabular-nums">
                {goal.count} / {goal.target} 件
              </strong>
              {goal.achieved && <Badge variant="success">達成</Badge>}
            </p>
          )}
          {goal.history.length > 0 && (
            <Table aria-label="週次目標の過去の結果">
              <TableHeader>
                <TableRow>
                  <TableHead>週 (期間)</TableHead>
                  <TableHead>目標</TableHead>
                  <TableHead>結果</TableHead>
                  <TableHead>達成状況</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {goal.history.map((week) => (
                  <TableRow key={week.weekStart}>
                    <TableCell>{formatGoalWeek(week.weekStart)}</TableCell>
                    <TableCell>{week.target} 件</TableCell>
                    <TableCell>{week.count} 件</TableCell>
                    <TableCell>
                      <Badge variant={week.achieved ? "success" : "default"}>
                        {week.achieved ? "達成" : "未達成"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </>
      )}
    </section>
  );
}
