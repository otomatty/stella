import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Notice } from "@/components/common/Notice";
import { TaskSupportPanel } from "@/components/instructor/TaskSupportPanel";
import { MemoMessage } from "@/components/instructor/MemoMessage";
import { FirstStepsCard } from "@/components/learner/FirstStepsCard";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useFirstSteps } from "@/hooks/useFirstSteps";
import { type AdminUserDetailData, getAdminUserDetail } from "@/lib/admin-users-api";
import { ApiClientError } from "@/lib/api-client";
import { formatUserDate, ProfileAvatar, RoleBadge, UserStatusBadge } from "./shared";
import { UserAccount } from "./UserAccount";
import { UserActivityHours } from "./UserActivityHours";
import {
  DetailSection,
  UserCurrentStage,
  UserDetailSummary,
  UserStageList,
  UserXpBreakdown,
} from "./UserDetailSections";

function UserListLink() {
  return (
    <Link to="/admin/users" className="font-medium text-brand-ink hover:underline">
      ユーザー
    </Link>
  );
}

function DetailNotice({ children, info }: { children: string; info?: boolean }) {
  return (
    <div className="space-y-3">
      <Notice tone={info ? "info" : "danger"} role={info ? "status" : "alert"}>
        {children}
      </Notice>
      <Link
        to="/admin/users"
        className="inline-block text-sm font-medium text-brand-ink hover:underline"
      >
        ユーザー一覧へ戻る
      </Link>
    </div>
  );
}

export function UserAdminDetail({
  userId,
  currentUserId,
  backendEnabled,
}: {
  userId: string;
  currentUserId: string | null;
  backendEnabled: boolean;
}) {
  if (!backendEnabled) return <DetailNotice info>デモでは詳細を表示しません</DetailNotice>;
  return <UserAdminDetailLive userId={userId} currentUserId={currentUserId} />;
}

function UserAdminDetailLive({
  userId,
  currentUserId,
}: {
  userId: string;
  currentUserId: string | null;
}) {
  const [data, setData] = useState<AdminUserDetailData | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    void getAdminUserDetail(userId, controller.signal)
      .then((user) => {
        if (!controller.signal.aborted) setData(user);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setError(
          err instanceof ApiClientError && err.status === 404
            ? "ユーザーが見つかりません"
            : err instanceof Error
              ? err.message
              : "ユーザーの詳細を取得できませんでした",
        );
      });
    return () => controller.abort();
  }, [userId]);

  if (error) return <DetailNotice>{error}</DetailNotice>;
  if (!data) return <UserAdminDetailSkeleton />;

  return (
    <UserDetailContent
      data={data}
      currentUserId={currentUserId}
      onAccountChanged={async (fields) => {
        setData(
          (previous) => previous && { ...previous, profile: { ...previous.profile, ...fields } },
        );
        try {
          const refreshed = await getAdminUserDetail(userId);
          setData(refreshed);
        } catch {
          throw new Error("アカウントは更新されましたが、詳細を再取得できませんでした");
        }
      }}
    />
  );
}

export function UserDetailContent({
  data,
  currentUserId,
  onAccountChanged,
}: {
  data: AdminUserDetailData;
  currentUserId: string | null;
  onAccountChanged: Parameters<typeof UserAccount>[0]["onChanged"];
}) {
  const { profile, concerns } = data;
  const firstSteps = useFirstSteps(profile.id, !profile.disabled);
  const [messageOpen, setMessageOpen] = useState(false);
  const [updatedMemo, setUpdatedMemo] = useState<AdminUserDetailData["mentor_memo"]>(null);
  const memo = updatedMemo?.id === data.mentor_memo?.id ? updatedMemo : data.mentor_memo;
  const stage = data.stages.find((entry) => entry.stage_id === data.current_stage) ?? null;
  return (
    <div className="space-y-4">
      <nav aria-label="パンくず" className="text-sm text-ink-3">
        <ol className="flex flex-wrap gap-2">
          <li>
            <UserListLink />
          </li>
          <li aria-current="page">
            <span className="mr-2" aria-hidden="true">
              ›
            </span>
            {profile.display_name}
          </li>
        </ol>
      </nav>
      <Card className="p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <ProfileAvatar profile={profile} size="lg" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="break-words text-xl font-semibold">{profile.display_name}</h1>
                {profile.id === currentUserId && (
                  <span className="text-xs text-ink-3">(あなた)</span>
                )}
                <RoleBadge role={profile.role} />
                <UserStatusBadge status={data.status} />
                {profile.disabled && <Badge variant="danger">無効</Badge>}
              </div>
              <dl className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-ink-3">
                <div>
                  <dt className="sr-only">メール</dt>
                  <dd className="break-all">{profile.email ?? "—"}</dd>
                </div>
                <div>
                  <dt className="sr-only">グループ</dt>
                  <dd className="break-words">
                    {profile.groups.map(({ name }) => name).join("、") || "グループなし"}
                  </dd>
                </div>
                <div className="flex gap-1">
                  <dt>登録日</dt>
                  <dd>{formatUserDate(profile.created_at)}</dd>
                </div>
                <div className="flex gap-1">
                  <dt>最終ログイン</dt>
                  <dd>{formatUserDate(profile.last_login_at)}</dd>
                </div>
              </dl>
            </div>
          </div>
          <div className={messageOpen ? "ml-auto w-full max-w-lg space-y-2" : "ml-auto"}>
            <MemoMessage
              key={memo?.id}
              memo={memo}
              label="ひとこと声をかける"
              open={messageOpen}
              onOpenChange={setMessageOpen}
              onSent={setUpdatedMemo}
            />
          </div>
        </div>
      </Card>
      {concerns.length > 0 && (
        <section className="rounded-xl border border-danger/40 bg-danger-soft px-4 py-3.5">
          <h2 className="font-semibold text-danger">気になること</h2>
          <ul className="mt-2 space-y-2 text-sm">
            {concerns.map((concern) => (
              <li key={concern.signal}>
                <p className="font-medium">{concern.title}</p>
                <p className="break-words text-ink-2">{concern.body}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      <UserDetailSummary data={data} />
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="min-w-0 space-y-4">
          <UserActivityHours userId={profile.id} />
          <UserCurrentStage stage={stage} tasks={data.current_stage_tasks} />
          {firstSteps?.stage_started ? <FirstStepsCard data={firstSteps} compact /> : null}
        </div>
        <div className="min-w-0 space-y-4">
          <UserXpBreakdown {...data.level} />
          <UserStageList stages={data.stages} currentStageId={data.current_stage} />
          <DetailSection title="確認・相談の記録">
            <TaskSupportPanel userId={profile.id} />
          </DetailSection>
          <DetailSection title="週次の育成メモ">
            {memo ? (
              <div className="space-y-2 break-words text-sm">
                <p className="text-xs text-ink-3">
                  {formatUserDate(memo.weekStart)}〜{formatUserDate(memo.weekEnd)}
                </p>
                {memo.state === "ready" ? (
                  <>
                    {memo.summary && <p className="whitespace-pre-wrap">{memo.summary}</p>}
                    {memo.observations.length > 0 && (
                      <ul className="list-disc space-y-1 pl-5">
                        {memo.observations.map((observation, index) => (
                          // biome-ignore lint/suspicious/noArrayIndexKey: 同じ文を含み得る保存済みのメモの順序
                          <li key={index}>{observation}</li>
                        ))}
                      </ul>
                    )}
                    {memo.actionReason && <p className="text-xs text-ink-3">{memo.actionReason}</p>}
                  </>
                ) : memo.state === "failed" ? (
                  <Notice role="alert">この週のメモを作れませんでした</Notice>
                ) : (
                  <p className="text-ink-3">メモを作成しています</p>
                )}
              </div>
            ) : (
              <p className="text-sm text-ink-3">育成メモはまだありません</p>
            )}
          </DetailSection>
          <DetailSection title="アカウント">
            <UserAccount
              profile={profile}
              currentStageId={stage?.stage_id ?? null}
              currentUserId={currentUserId}
              onChanged={onAccountChanged}
            />
          </DetailSection>
        </div>
      </div>
    </div>
  );
}

function UserAdminDetailSkeleton() {
  return (
    <div className="space-y-4">
      <nav aria-label="パンくず" className="text-sm text-ink-3">
        <ol className="flex flex-wrap gap-2">
          <li>
            <UserListLink />
          </li>
          <li aria-hidden="true" className="flex items-center">
            <span className="mr-2">›</span>
            <Skeleton className="h-3.5 w-24" />
          </li>
        </ol>
      </nav>
      <span role="status" aria-busy="true" aria-live="polite" className="sr-only">
        ユーザーの詳細を読み込んでいます
      </span>
      <Card className="p-4 sm:p-5" aria-hidden="true">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <Skeleton aria-hidden="true" className="size-10 shrink-0 rounded-full" />
            <div className="min-w-0">
              <div aria-hidden="true" className="flex min-h-7 flex-wrap items-center gap-2">
                <Skeleton className="h-5 w-32 max-w-full" />
                <Skeleton className="h-5 w-14 rounded-full" />
                <Skeleton className="h-5 w-16 rounded-full" />
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-3">
                <Skeleton aria-hidden="true" className="h-3 w-36 max-w-full" />
                <Skeleton aria-hidden="true" className="h-3 w-20" />
                <div className="flex items-center gap-1">
                  登録日 <Skeleton aria-hidden="true" className="h-3 w-16" />
                </div>
                <div className="flex items-center gap-1">
                  最終ログイン <Skeleton aria-hidden="true" className="h-3 w-16" />
                </div>
              </div>
            </div>
          </div>
          <Skeleton aria-hidden="true" className="ml-auto h-7 w-32 rounded-full" />
        </div>
      </Card>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" aria-hidden="true">
        <Card className="space-y-1.5 p-3.5">
          <h2 className="text-xs font-medium text-ink-3">レベル</h2>
          <div className="flex flex-wrap items-center gap-2">
            <Skeleton aria-hidden="true" className="size-11 rounded-full" />
            <div>
              <div className="flex h-6 items-center">
                <Skeleton aria-hidden="true" className="h-4 w-16" />
              </div>
              <div className="flex items-center gap-1 text-xs text-ink-3">
                次まで <Skeleton aria-hidden="true" className="h-3 w-10" /> XP
              </div>
            </div>
          </div>
        </Card>
        {[
          { title: "連続学習", caption: "最長" },
          { title: "4週で学んだ日", caption: "12週で" },
          { title: "修了したステージ" },
        ].map(({ title, caption }) => (
          <Card key={title} className="space-y-1.5 p-3.5">
            <h2 className="text-xs font-medium text-ink-3">{title}</h2>
            <div className="flex h-7 items-center">
              <Skeleton aria-hidden="true" className="h-[18px] w-12" />
            </div>
            {caption && (
              <div className="flex items-center gap-1 text-xs text-ink-3">
                {caption} <Skeleton aria-hidden="true" className="h-3 w-8" /> 日
              </div>
            )}
          </Card>
        ))}
      </div>
      <div
        className="grid items-start gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"
        aria-hidden="true"
      >
        <div className="min-w-0 space-y-4">
          <Card>
            <CardHeader className="justify-between">
              <h2 className="text-sm font-semibold">いつ学んでいるか</h2>
              <fieldset
                aria-label="集計期間"
                className="inline-flex rounded-md border border-border"
              >
                {[4, 12, 26].map((weeks) => (
                  <button
                    key={weeks}
                    type="button"
                    disabled
                    aria-pressed={weeks === 12}
                    className="px-2.5 py-1.5 text-xs aria-pressed:bg-brand-soft aria-pressed:font-semibold aria-pressed:text-brand-ink [&+&]:border-l [&+&]:border-border"
                  >
                    {weeks}週
                  </button>
                ))}
              </fieldset>
            </CardHeader>
            <CardContent>
              <UserDetailSkeletonLines />
            </CardContent>
          </Card>
          <DetailSection title="いまのステージ">
            <UserDetailSkeletonLines />
          </DetailSection>
        </div>
        <div className="min-w-0 space-y-4">
          <DetailSection title="レベルと XP の内訳">
            <div aria-hidden="true" className="mb-4 space-y-1.5">
              <div className="flex h-4 items-center justify-between gap-2">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-3 w-20" />
              </div>
              <Skeleton className="h-1.5 w-full rounded-full" />
            </div>
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border text-xs text-ink-3">
                <tr>
                  <th scope="col" className="pb-2 font-medium">
                    学習内容
                  </th>
                  <th scope="col" className="pb-2 text-right font-medium">
                    件数
                  </th>
                  <th scope="col" className="pb-2 text-right font-medium">
                    XP
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {["レッスン", "小テスト", "修了したステージ"].map((label) => (
                  <tr key={label}>
                    <th scope="row" className="py-2 font-normal">
                      {label}
                    </th>
                    <td className="pl-2">
                      <Skeleton aria-hidden="true" className="ml-auto h-3.5 w-6" />
                    </td>
                    <td className="pl-2">
                      <Skeleton aria-hidden="true" className="ml-auto h-3.5 w-10" />
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="border-t border-border font-semibold">
                <tr>
                  <th scope="row" colSpan={2} className="pt-2">
                    合計
                  </th>
                  <td className="pt-2">
                    <Skeleton aria-hidden="true" className="ml-auto h-3.5 w-10" />
                  </td>
                </tr>
              </tfoot>
            </table>
          </DetailSection>
          {["ステージ", "確認・相談の記録", "週次の育成メモ", "アカウント"].map((title) => (
            <DetailSection key={title} title={title}>
              <UserDetailSkeletonLines />
            </DetailSection>
          ))}
        </div>
      </div>
    </div>
  );
}

function UserDetailSkeletonLines() {
  return (
    <div aria-hidden="true">
      <div className="flex h-5 items-center">
        <Skeleton className="h-3.5 w-44 max-w-full" />
      </div>
      <div className="flex h-5 items-center">
        <Skeleton className="h-3 w-28 max-w-full" />
      </div>
    </div>
  );
}
