import { Link } from "@tanstack/react-router";
import type { LearningPace } from "@stella/shared/study/pace";
import { useEffect, useState } from "react";
import { Notice } from "@/components/common/Notice";
import { TaskSupportPanel } from "@/components/instructor/LearningPaceManager";
import { MemoMessage } from "@/components/instructor/MemoMessage";
import { LearningPacePanel } from "@/components/learner/LearningPacePanel";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SkeletonRows } from "@/components/ui/skeleton";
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
  if (!data) return <SkeletonRows className="p-4" />;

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
  const [pace, setPace] = useState<LearningPace | null>(null);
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
      <UserDetailSummary data={data} pace={pace} />
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="min-w-0 space-y-4">
          <UserActivityHours userId={profile.id} />
          <UserCurrentStage stage={stage} tasks={data.current_stage_tasks} />
          <LearningPacePanel userId={profile.id} onPaceLoaded={setPace} className="" />
        </div>
        <div className="min-w-0 space-y-4">
          <UserXpBreakdown {...data.level} />
          <UserStageList stages={data.stages} currentStageId={data.current_stage} />
          <DetailSection title="支援の記録">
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
