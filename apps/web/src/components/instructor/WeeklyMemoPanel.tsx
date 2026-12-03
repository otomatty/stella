/**
 * 週次の育成メモ (#38・07 §6.5)。staff が 5 分で読み、その場で一言の声掛けや様子見を記録する。
 * 講師ダッシュボードと管理者のダッシュボードに置く。
 *
 * - メモは講師向け。受講者本人には見せない (API も講師・管理者にしか返さない)。
 * - 一言は講師が直してから送る。送るのは講師が書いた文だけ (受講者への通知)。
 */

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import {
  MEMO_ACTION_LABELS,
  type MentorMemoView,
  materialFacts,
} from "@stella/shared/mentoring/weekly-memo";
import { addStudyDays } from "@stella/shared/study/activity";
import { apiFetch } from "@/lib/api-client";
import { ChevronLeft, ChevronRight } from "@/lib/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardActions, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MemoMessage } from "./MemoMessage";
import { memosForWeek, weeklyMemoIntro } from "./weekly-memo-view";

interface MemoList {
  week: string;
  weekEnd: string;
  memos: MentorMemoView[];
}

const date = (value: string) => value.replaceAll("-", "/");

function formatAt(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleString("ja-JP", {
        month: "numeric",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
}

export function WeeklyMemoPanel() {
  const intro = weeklyMemoIntro();
  const [week, setWeek] = useState<string | null>(null);
  const [latest, setLatest] = useState<string | null>(null);
  const [data, setData] = useState<MemoList | null>(null);
  const [error, setError] = useState<string | null>(null);
  const load = useCallback(
    async (signal?: AbortSignal) => {
      try {
        const result = await apiFetch<MemoList>(
          `/api/mentor-memos${week ? `?week=${encodeURIComponent(week)}` : ""}`,
          { signal },
        );
        if (signal?.aborted) return;
        setData(result);
        setError(null);
        if (!week) setLatest(result.week);
      } catch (err) {
        if (!signal?.aborted)
          setError(err instanceof Error ? err.message : "育成メモを取得できませんでした");
      }
    },
    [week],
  );
  useEffect(() => {
    const controller = new AbortController();
    void load(controller.signal);
    return () => controller.abort();
  }, [load]);
  // 見出し・操作は求めた週に合わせる。週を切り替えて取得している間は、前の週のメモを出さない。
  const shown = week ?? data?.week ?? null;
  const memos = memosForWeek(data, week);
  const goTo = (next: string) => {
    setError(null);
    setWeek(next);
  };
  const replace = (memo: MentorMemoView) =>
    setData((d) =>
      d && d.week === memo.weekStart
        ? { ...d, memos: d.memos.map((m) => (m.id === memo.id ? memo : m)) }
        : d,
    );
  return (
    <Card className="mb-5">
      <CardHeader>
        <CardTitle>週次の育成メモ</CardTitle>
        <CardActions>
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label="前の週"
            disabled={!shown}
            onClick={() => shown && goTo(addStudyDays(shown, -7))}
          >
            <ChevronLeft size={14} />
          </Button>
          <span className="text-xs text-ink-3">
            {shown ? `${date(shown)}〜${date(addStudyDays(shown, 6))}` : ""}
          </span>
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label="次の週"
            disabled={!shown || !latest || shown >= latest}
            onClick={() => shown && goTo(addStudyDays(shown, 7))}
          >
            <ChevronRight size={14} />
          </Button>
        </CardActions>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-xs text-ink-3">
          {intro.scope}
          予定と実績の差・スキル・つまずき・レビューの結果から AI が書きます
          (使えないときは記録からの機械的な要約)。受講者には見せません。
        </p>
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
        {!memos && !error ? <p className="text-sm text-ink-3">読み込んでいます</p> : null}
        {memos && memos.length === 0 ? <p className="text-sm text-ink-3">{intro.empty}</p> : null}
        {memos?.map((memo) => (
          <MemoItem key={memo.id} memo={memo} onChanged={replace} />
        ))}
      </CardContent>
    </Card>
  );
}

function MemoItem({
  memo,
  onChanged,
}: {
  memo: MentorMemoView;
  onChanged: (memo: MentorMemoView) => void;
}) {
  const [messageOpen, setMessageOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [sendingMessage, setSendingMessage] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recordWatch = async () => {
    setSaving(true);
    try {
      const result = await apiFetch<{ memo: MentorMemoView }>(
        `/api/mentor-memos/${encodeURIComponent(memo.id)}/actions`,
        { method: "POST", body: { kind: "watch" } },
      );
      onChanged(result.memo);
      setError(null);
      setMessageOpen(false);
      toast.success("「様子見」を記録しました");
    } catch (err) {
      setError(err instanceof Error ? err.message : "対応を記録できませんでした");
    } finally {
      setSaving(false);
    }
  };
  if (memo.state !== "ready")
    return (
      <section className="border border-border rounded-md p-3">
        <div className="text-sm font-medium">{memo.learnerName}</div>
        <p className="text-sm text-ink-3 mt-1">
          {memo.state === "failed"
            ? "この週のメモを作れませんでした。課題ごとの確認・相談の記録を直接確認してください。"
            : "メモを作成しています。しばらくしてから開いてください。"}
        </p>
      </section>
    );
  return (
    <section className="border border-border rounded-md p-3 space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold">{memo.learnerName}</span>
        {memo.suggestedAction ? (
          <Badge variant={memo.suggestedAction === "watch" ? "default" : "warning"}>
            おすすめ: {MEMO_ACTION_LABELS[memo.suggestedAction]}
          </Badge>
        ) : null}
        {memo.handledAt ? <Badge variant="success">対応済み</Badge> : <Badge>未対応</Badge>}
        {memo.source === "fallback" ? (
          <span className="text-xs text-ink-3">記録からの機械的な要約</span>
        ) : null}
      </div>
      {memo.summary ? <p className="text-sm">{memo.summary}</p> : null}
      {memo.observations.length ? (
        <ul className="list-disc pl-5 text-sm space-y-0.5">
          {memo.observations.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      ) : null}
      {memo.actionReason ? <p className="text-xs text-ink-2">{memo.actionReason}</p> : null}
      {memo.material ? (
        <details>
          <summary className="cursor-pointer text-xs font-semibold">材料 (集計した記録)</summary>
          <ul className="mt-1 text-xs text-ink-3 space-y-0.5">
            {materialFacts(memo.material).map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </details>
      ) : null}
      {memo.actions.length ? (
        <ul className="text-xs text-ink-3 space-y-0.5">
          {memo.actions.map((a) => (
            <li key={`${a.kind}:${a.at}`}>
              {formatAt(a.at)} ·{" "}
              {a.kind === "message" || a.kind === "watch"
                ? MEMO_ACTION_LABELS[a.kind]
                : a.kind === "pace"
                  ? "ペースの調整 (廃止)"
                  : "過去の対応"}
              {a.detail ? ` · ${a.detail}` : ""}
            </li>
          ))}
        </ul>
      ) : null}
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <MemoMessage
          memo={memo}
          label="一言を送る"
          open={messageOpen}
          onOpenChange={setMessageOpen}
          onSent={onChanged}
          onSendingChange={setSendingMessage}
          disabled={saving}
        />
        <Button
          size="sm"
          variant="ghost"
          disabled={saving || sendingMessage}
          onClick={() => void recordWatch()}
        >
          様子見にする
        </Button>
      </div>
    </section>
  );
}
