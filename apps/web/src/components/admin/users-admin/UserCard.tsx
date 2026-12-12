import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { userStatusNeedsFollowUp } from "@stella/shared/admin/user-status";
import { studyDateStartMs } from "@stella/shared/study/activity";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import type { AdminUserCardData } from "@/lib/admin-users-api";
import { Search } from "@/lib/icons";
import { cn } from "@/lib/utils";
import { ProfileAvatar, UserStageProgress, UserStatusBadge } from "./shared";
import { HEAT_LEVELS, studyCalendar, WEEKDAYS } from "./user-activity";

const grid =
  "grid grid-cols-1 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(240px,1fr))] 2xl:grid-cols-4";

export function UserCard({
  user,
  today,
  currentUserId,
  readOnly = false,
}: {
  user: AdminUserCardData;
  today: string;
  currentUserId: string | null;
  readOnly?: boolean;
}) {
  const cells = studyCalendar(user.days, today);
  const calendarActiveDays = cells.filter((cell) => cell.level > 0).length;
  const lastDays = user.last_study_date
    ? Math.max(0, (studyDateStartMs(today) - studyDateStartMs(user.last_study_date)) / 86_400_000)
    : null;
  const className = cn(
    "flex w-full min-w-0 flex-col gap-3 rounded-xl border border-border bg-card p-3.5 text-foreground",
    user.disabled && "bg-sunken",
  );
  const content = (
    <>
      <div className="flex items-center gap-2">
        <span className={cn("inline-flex", user.disabled && "opacity-70")}>
          <ProfileAvatar profile={user} />
        </span>
        <div className="min-w-0 flex-1 break-words text-sm font-semibold">
          {user.display_name}
          {user.id === currentUserId && (
            <span className="ml-1 text-xs font-normal text-ink-3">(あなた)</span>
          )}
          {user.email && <div className="text-xs font-normal text-ink-3">{user.email}</div>}
        </div>
        <Badge variant="accent">Lv {user.level.level}</Badge>
      </div>
      <div className="min-h-8">
        <UserStageProgress stage={user.current_stage} />
      </div>
      <div
        role="img"
        aria-label={`3週前の月曜から今週までの学習。学習した日 ${calendarActiveDays} 日`}
        className={cn("grid grid-cols-7 gap-1", user.disabled && "opacity-75")}
      >
        {WEEKDAYS.map((day) => (
          <span key={day} className="text-center text-[10px] text-ink-3">
            {day}
          </span>
        ))}
        {cells.map((cell) => (
          <span
            key={cell.date}
            className={cn(
              "h-3 rounded-[3px] border border-transparent",
              HEAT_LEVELS[cell.level],
              cell.today && "outline outline-offset-1 outline-brand",
              cell.future && "border-dashed border-ink-3 bg-transparent",
            )}
          />
        ))}
      </div>
      <div className="mt-auto flex flex-wrap items-center gap-1.5 border-t border-border pt-2.5">
        <UserStatusBadge status={user.status} />
        {user.disabled && (
          <Badge variant="danger" className="text-ink-2">
            無効
          </Badge>
        )}
        <span className="ml-auto text-xs text-ink-3">
          {lastDays === null && user.days.length === 0
            ? "学習の記録なし"
            : `4週で ${user.days.length}日`}
          {lastDays !== null && ` · 最終 ${lastDays === 0 ? "今日" : `${lastDays}日前`}`}
        </span>
      </div>
    </>
  );
  return readOnly ? (
    <div className={className}>{content}</div>
  ) : (
    <Link
      to="/admin/users/$userId"
      params={{ userId: user.id }}
      className={cn(
        className,
        "transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
      )}
    >
      {content}
    </Link>
  );
}

const filters = [
  { id: "all", label: "すべて" },
  { id: "follow-up", label: "要フォロー" },
  { id: "student", label: "受講者" },
  { id: "admin", label: "管理者" },
] as const;

export function UserCardList({
  users,
  loading,
  today,
  currentUserId,
  readOnly,
}: {
  users: AdminUserCardData[] | null;
  loading?: boolean;
  today: string;
  currentUserId: string | null;
  readOnly?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const search = query.trim().toLowerCase();
  const matching = (users ?? []).filter(
    (user) =>
      user.display_name.toLowerCase().includes(search) ||
      user.email?.toLowerCase().includes(search),
  );
  const followUp = (user: AdminUserCardData) => userStatusNeedsFollowUp(user.status);
  const filtered = {
    all: matching,
    "follow-up": matching.filter(followUp),
    student: matching.filter((user) => user.role === "student"),
    admin: matching.filter((user) => user.role === "admin"),
  };
  const visible = [...filtered[filter]].sort(
    (a, b) =>
      Number(followUp(b)) - Number(followUp(a)) ||
      a.display_name.localeCompare(b.display_name, "ja"),
  );
  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="relative w-full sm:w-64">
          <Search
            aria-hidden="true"
            size={14}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-3"
          />
          <Input
            type="search"
            aria-label="名前・メールで検索"
            placeholder="名前・メールで検索…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-8"
          />
        </div>
        <fieldset aria-label="ユーザーの絞り込み" className="flex flex-wrap gap-2">
          {filters.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === filter}
              onClick={() => setFilter(id)}
              className="rounded-full border border-border bg-card px-3 py-1 text-xs text-ink-2 hover:border-brand aria-pressed:border-brand aria-pressed:bg-brand-soft aria-pressed:text-brand-ink"
            >
              {label} {filtered[id].length}
            </button>
          ))}
        </fieldset>
      </div>
      {loading ? (
        <div
          className={grid}
          role="status"
          aria-label="ユーザーを読み込み中"
          aria-busy="true"
          aria-live="polite"
        >
          {["first", "second", "third", "fourth"].map((key) => (
            <UserCardSkeleton key={key} />
          ))}
        </div>
      ) : (
        users &&
        (visible.length > 0 ? (
          <ul aria-label="ユーザーの一覧" className={grid}>
            {visible.map((user) => (
              <li key={user.id} className="flex">
                <UserCard
                  user={user}
                  today={today}
                  currentUserId={currentUserId}
                  readOnly={readOnly}
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-10 text-center text-sm text-ink-3">
            {users.length
              ? "条件に一致するユーザーがいません。"
              : "まだユーザーがいません。 「ユーザーを招待」 から追加してください。"}
          </p>
        ))
      )}
    </>
  );
}

function UserCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex w-full min-w-0 flex-col gap-3 rounded-xl border border-border bg-card p-3.5"
    >
      <div className="flex items-center gap-2">
        <Skeleton className="size-6 shrink-0 rounded-full" />
        <div className="min-w-0 flex-1">
          <div className="flex h-5 items-center">
            <Skeleton className="h-3.5 w-24 max-w-full" />
          </div>
          <div className="flex h-4 items-center">
            <Skeleton className="h-3 w-36 max-w-full" />
          </div>
        </div>
        <Skeleton className="h-5 w-10 shrink-0 rounded-full" />
      </div>
      <div className="min-h-8 space-y-1.5">
        <div className="flex h-4 items-center justify-between gap-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-3 w-7" />
        </div>
        <Skeleton className="h-[5px] w-full rounded-full" />
      </div>
      <div className="grid grid-cols-7 gap-1">
        {WEEKDAYS.map((day) => (
          <span key={day} className="text-center text-[10px] text-ink-3">
            {day}
          </span>
        ))}
        {["first-week", "second-week", "third-week", "fourth-week"].flatMap((week) =>
          WEEKDAYS.map((day) => <Skeleton key={`${week}-${day}`} className="h-3 rounded-[3px]" />),
        )}
      </div>
      <div className="mt-auto flex items-center gap-1.5 border-t border-border pt-2.5">
        <Skeleton className="h-5 w-12 rounded-full" />
        <div className="ml-auto flex h-4 items-center">
          <Skeleton className="h-3 w-24" />
        </div>
      </div>
    </div>
  );
}
