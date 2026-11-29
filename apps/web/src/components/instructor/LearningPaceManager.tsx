import { Notice } from "@/components/common/Notice";
import { useFirstSteps } from "@/hooks/useFirstSteps";
import { FirstStepsCard } from "@/components/learner/FirstStepsCard";
import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "@/lib/api-client";
import { LearningPacePanel } from "@/components/learner/LearningPacePanel";
import { NativeSelect } from "@/components/ui/native-select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TaskSupportSummary } from "@/components/learner/TaskSupportSummary";
import type { TaskSupportRecord } from "@stella/shared/tasks/support-record";

interface Learners {
  learners: { id: string; name: string }[];
}
export function LearningPaceManager() {
  const [data, setData] = useState<Learners | null>(null);
  const [selected, setSelected] = useState("");
  const firstSteps = useFirstSteps(selected, Boolean(selected));
  const [error, setError] = useState<string | null>(null);
  const [revision, setRevision] = useState(0);
  const load = useCallback(async (signal?: AbortSignal) => {
    try {
      const result = await apiFetch<Learners>("/api/learning-pace/learners", { signal });
      if (!signal?.aborted) {
        setData(result);
        setError(null);
      }
    } catch (err) {
      if (!signal?.aborted)
        setError(err instanceof Error ? err.message : "受講者を取得できませんでした");
    }
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    void load(controller.signal);
    return () => controller.abort();
  }, [load]);
  return (
    <Card className="mb-5">
      <CardHeader>
        <CardTitle>受講者の学習ペース</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
        <Label htmlFor="pace-learner">受講者</Label>
        <NativeSelect
          id="pace-learner"
          size="lg"
          className="w-full"
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
        >
          <option value="">受講者を選択してください</option>
          {data?.learners.map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </NativeSelect>
        {data && !data.learners.length ? (
          <p className="text-sm text-ink-3">受講者がいません。</p>
        ) : null}
        {selected ? (
          <>
            {firstSteps?.stage_started ? <FirstStepsCard data={firstSteps} compact /> : null}
            <LearningPacePanel key={`${selected}:${revision}`} userId={selected} />
            <TaskSupportPanel key={`support-${selected}`} userId={selected} />
            <DiagnosisForm
              key={`diagnosis-${selected}`}
              userId={selected}
              onChanged={() => setRevision((n) => n + 1)}
            />
          </>
        ) : null}
      </CardContent>
    </Card>
  );
}

function DiagnosisForm({ userId, onChanged }: { userId: string; onChanged: () => void }) {
  const [data, setData] = useState<{
    skills: string[];
    confirmed: { skillId: string; evidence: string }[];
  } | null>(null);
  const [skill, setSkill] = useState("");
  const [evidence, setEvidence] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const load = useCallback(
    async (signal?: AbortSignal) => {
      try {
        const result = await apiFetch<NonNullable<typeof data>>(
          `/api/learning-pace/${encodeURIComponent(userId)}/diagnostics`,
          { signal },
        );
        if (!signal?.aborted) {
          setData(result);
          setError(null);
        }
      } catch (err) {
        if (!signal?.aborted)
          setError(err instanceof Error ? err.message : "診断を取得できませんでした");
      }
    },
    [userId],
  );
  useEffect(() => {
    const c = new AbortController();
    void load(c.signal);
    return () => c.abort();
  }, [load]);
  const save = async (remove?: string) => {
    setSaving(true);
    try {
      await apiFetch(
        `/api/learning-pace/${encodeURIComponent(userId)}/diagnostics${remove ? `/${encodeURIComponent(remove)}` : ""}`,
        {
          method: remove ? "DELETE" : "PUT",
          body: remove ? undefined : { skill_id: skill, evidence },
        },
      );
      await load();
      setEvidence("");
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "診断を保存できませんでした");
    } finally {
      setSaving(false);
    }
  };
  return (
    <details>
      <summary className="cursor-pointer text-sm font-semibold">開始診断で確認したスキル</summary>
      <p className="text-xs text-ink-3 mt-2">
        根拠を確認して登録すると、そのスキルの練習時間を短縮して予定を引き直します。確認A・Bは維持します。
      </p>
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
      <ul className="text-sm space-y-1 my-2">
        {data?.confirmed.map((c) => (
          <li key={c.skillId}>
            {c.skillId} · {c.evidence}{" "}
            <Button
              size="sm"
              variant="ghost"
              disabled={saving}
              onClick={() => void save(c.skillId)}
            >
              取り消す
            </Button>
          </li>
        ))}
      </ul>
      <form
        className="space-y-2"
        onSubmit={(e) => {
          e.preventDefault();
          void save();
        }}
      >
        <Label htmlFor={`pace-skill-${userId}`}>確認したスキル</Label>
        <NativeSelect
          id={`pace-skill-${userId}`}
          required
          size="lg"
          className="w-full"
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
        >
          <option value="">スキルを選択してください</option>
          {data?.skills.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </NativeSelect>
        <Label htmlFor={`pace-evidence-${userId}`}>診断の根拠</Label>
        <Input
          id={`pace-evidence-${userId}`}
          required
          maxLength={2000}
          value={evidence}
          onChange={(e) => setEvidence(e.target.value)}
          placeholder="確認した課題・成果物など"
        />
        <Button type="submit" disabled={saving || !skill || !evidence.trim()}>
          確認済みとして登録
        </Button>
      </form>
    </details>
  );
}

/** 課題ごとの支援の記録 (#38)。受講者が自分の課題一覧で見るものと同じ内容。 */
export function TaskSupportPanel({ userId }: { userId: string }) {
  const [records, setRecords] = useState<TaskSupportRecord[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    apiFetch<{ tasks: TaskSupportRecord[] }>(
      `/api/task-support?userId=${encodeURIComponent(userId)}`,
      { signal: controller.signal },
    )
      .then((data) => {
        if (!controller.signal.aborted) setRecords(data.tasks);
      })
      .catch((err: unknown) => {
        if (!controller.signal.aborted)
          setError(err instanceof Error ? err.message : "支援の記録を取得できませんでした");
      });
    return () => controller.abort();
  }, [userId]);
  if (error) return <Notice role="alert">{error}</Notice>;

  return (
    <details>
      <summary className="cursor-pointer text-sm font-semibold">課題ごとの支援の記録</summary>
      <p className="text-xs text-ink-3 mt-2">
        ヒント・解答例・解説を開いた記録、提出に添えた支援、管理者への相談、人のレビュー、手元の確認の回数を表示します。
        支援を受けて合格した課題には「支援付き」と表示します。
      </p>
      {!records ? (
        <p className="text-sm text-ink-3 mt-2">読み込んでいます</p>
      ) : records.length === 0 ? (
        <p className="text-sm text-ink-3 mt-2">まだ記録がありません</p>
      ) : (
        <ul className="mt-2 space-y-3">
          {records.map((r) => (
            <li key={r.taskId}>
              <div className="text-sm font-medium">{r.title}</div>
              <div className="text-xs text-ink-3">{r.stageTitle}</div>
              <TaskSupportSummary record={r} />
            </li>
          ))}
        </ul>
      )}
    </details>
  );
}
