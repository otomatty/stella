import { Fragment, useEffect, useState } from "react";
import { Notice } from "@/components/common/Notice";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import {
  type ActivityWeeks,
  type AdminUserActivityHours,
  getAdminUserActivityHours,
} from "@/lib/admin-users-api";
import { cn } from "@/lib/utils";
import { activityHoursSummary, HEAT_LEVELS, WEEKDAYS } from "./user-activity";

const HOURS = Array.from({ length: 24 }, (_, hour) => hour);
const PERIODS = [4, 12, 26] as const;

export function UserActivityHours({ userId }: { userId: string }) {
  const [weeks, setWeeks] = useState<ActivityWeeks>(12);
  const [result, setResult] = useState<
    { weeks: ActivityWeeks } & ({ data: AdminUserActivityHours } | { error: string })
  >();
  useEffect(() => {
    const controller = new AbortController();
    void getAdminUserActivityHours(userId, weeks, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setResult({ weeks, data });
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted)
          setResult({
            weeks,
            error: error instanceof Error ? error.message : "学習の時間帯を取得できませんでした",
          });
      });
    return () => controller.abort();
  }, [userId, weeks]);

  const shown = result?.weeks === weeks ? result : undefined;
  return (
    <Card>
      <CardHeader className="justify-between">
        <h2 className="text-sm font-semibold">いつ学んでいるか</h2>
        <fieldset aria-label="集計期間" className="inline-flex rounded-md border border-border">
          {PERIODS.map((period) => (
            <button
              key={period}
              type="button"
              className="px-2.5 py-1.5 text-xs hover:bg-muted aria-pressed:bg-brand-soft aria-pressed:font-semibold aria-pressed:text-brand-ink [&+&]:border-l [&+&]:border-border"
              aria-pressed={weeks === period}
              onClick={() => setWeeks(period)}
            >
              {period}週
            </button>
          ))}
        </fieldset>
      </CardHeader>
      <CardContent>
        {!shown ? (
          <p role="status" className="text-sm text-ink-3">
            学習の時間帯を読み込んでいます…
          </p>
        ) : "error" in shown ? (
          <Notice role="alert">{shown.error}</Notice>
        ) : (
          <ActivityChart data={shown.data} />
        )}
      </CardContent>
    </Card>
  );
}

export function ActivityChart({ data }: { data: AdminUserActivityHours }) {
  const summary = activityHoursSummary(data);
  const scores = new Map(data.cells.map((cell) => [cell.weekday * 24 + cell.hour, cell.score]));
  const maxCell = Math.max(1, ...scores.values());
  const maxHour = Math.max(1, ...data.hour_totals);
  const maxWeekday = Math.max(1, ...data.weekday_totals);
  const recordedSince = data.hours_recorded_since;
  return (
    <div className="space-y-3">
      <dl className="flex flex-wrap gap-2 text-xs">
        {[
          { label: "よく学ぶ時間帯", value: summary.peak, tone: "bg-brand-soft" },
          { label: "週末", value: summary.weekend, tone: "bg-muted" },
          { label: "0〜3時台に学習した日", value: summary.midnight, tone: "bg-warning-soft" },
        ].map(({ label, value, tone }) => (
          <div
            key={label}
            className={cn("flex flex-wrap items-baseline gap-x-2 rounded-md px-2.5 py-1.5", tone)}
          >
            <dt className="text-ink-3">{label}</dt>
            <dd className="font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
      <div
        role="img"
        aria-label={`${data.weeks}週間の曜日と時間ごとの学習量。よく学ぶ時間帯は${summary.peak}。週末は${summary.weekend}。0〜3時台に学習した日は${data.midnight_days}日。`}
        className="grid grid-cols-[1rem_repeat(24,minmax(0,1fr))_minmax(2.5rem,11%)] items-center gap-px sm:gap-0.5"
      >
        <span />
        {HOURS.map((hour) => (
          <span key={hour} className="text-center text-[9px] text-ink-3">
            {hour % 3 === 0 ? hour : ""}
          </span>
        ))}
        <span className="text-right text-[9px] text-ink-3">曜日計</span>
        {WEEKDAYS.map((day, weekday) => (
          <Fragment key={day}>
            <span className="text-[10px] font-medium text-ink-2">{day}</span>
            {HOURS.map((hour) => {
              const score = scores.get(weekday * 24 + hour) ?? 0;
              const level = Math.ceil((score / maxCell) * 4);
              return (
                <span
                  key={hour}
                  title={`${day}曜 ${hour}時台 · 学習量 ${score}`}
                  className={cn("h-4 rounded-[2px] sm:h-5", HEAT_LEVELS[level])}
                />
              );
            })}
            <div
              className="ml-1 h-1.5 rounded-full bg-muted"
              title={`${day}曜の合計 ${data.weekday_totals[weekday] ?? 0}`}
            >
              <div
                className="h-full rounded-full bg-brand"
                style={{ width: `${((data.weekday_totals[weekday] ?? 0) / maxWeekday) * 100}%` }}
              />
            </div>
          </Fragment>
        ))}
        <span className="self-end text-[10px] text-ink-3">計</span>
        {HOURS.map((hour) => (
          <div
            key={hour}
            className="flex h-8 items-end justify-center border-b border-border"
            title={`${hour}時台の合計 ${data.hour_totals[hour] ?? 0}`}
          >
            <span
              className="w-2/3 rounded-t-sm bg-brand"
              style={{ height: `${((data.hour_totals[hour] ?? 0) / maxHour) * 100}%` }}
            />
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-3">
        <span className="flex items-center gap-1">
          少ない
          {HEAT_LEVELS.map((color) => (
            <span key={color} className={cn("size-2.5 rounded-xs", color)} />
          ))}
          多い
        </span>
        <span>時刻は日本時間</span>
      </div>
      <details className="text-xs text-ink-2">
        <summary className="cursor-pointer">数値で見る</summary>
        {data.cells.length ? (
          <>
            <p className="mt-2">表に無い曜日・時間帯は 0 です。</p>
            <table className="mt-2 text-left">
              <thead>
                <tr>
                  <th scope="col" className="pr-4">
                    曜日
                  </th>
                  <th scope="col" className="pr-4">
                    時間帯
                  </th>
                  <th scope="col">学習量</th>
                </tr>
              </thead>
              <tbody>
                {data.cells.map(({ weekday, hour, score }) => (
                  <tr key={weekday * 24 + hour}>
                    <td>{WEEKDAYS[weekday]}曜</td>
                    <td>{hour}時台</td>
                    <td className="text-right tabular-nums">{score}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        ) : (
          <p className="mt-2">この期間の学習の記録はありません。</p>
        )}
      </details>
      {recordedSince === null ? (
        <Notice tone="info">
          動画・レッスンの時間帯の記録はまだありません (提出・小テスト・ヒントだけ)
        </Notice>
      ) : recordedSince > data.from ? (
        <Notice tone="info">
          {recordedSince.slice(5).replace("-", "/").replace(/\b0/g, "")}{" "}
          より前の動画・レッスンは時間帯の記録がありません (提出・小テスト・ヒントだけ)
        </Notice>
      ) : null}
    </div>
  );
}
