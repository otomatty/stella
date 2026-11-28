import { addStudyDays } from "@stella/shared/study/activity";
import type { ProfileRole } from "@stella/shared/cms/types";
import { Notice } from "@/components/common/Notice";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import type { AdminUserCardData } from "@/lib/admin-users-api";
import { Plus, Upload } from "@/lib/icons";
import { UserCardList } from "./UserCard";

const DEMO_TODAY = "2026-11-28";
const DEMO_USERS = [
  { name: "田中 翔太", email: "tanaka@example.com", role: "student" },
  { name: "佐藤 美咲", email: "sato.m@example.com", role: "student" },
  { name: "堀江 健", email: "horie@ursal.co.jp", role: "admin" },
  { name: "鈴木 健一", email: "suzuki@example.com", role: "student" },
  { name: "中村 理恵", email: "nakamura@ursal.co.jp", role: "admin" },
] satisfies { name: string; email: string; role: ProfileRole }[];

const DEMO_CARDS: AdminUserCardData[] = DEMO_USERS.map(({ name, email, role }, index) => {
  const offsets = role === "admin" ? [] : index === 1 ? [8, 11, 12, 15] : [0, 1, 4, 6, 9, 14, 18];
  return {
    id: email,
    user_id: email,
    display_name: name,
    email,
    role,
    initials: name.slice(0, 1),
    created_at: DEMO_TODAY,
    disabled: false,
    level: {
      level: role === "admin" ? 1 : index + 2,
      xp_total: 0,
      xp_into_level: 0,
      xp_to_next_level: 100,
    },
    current_stage:
      role === "student"
        ? {
            stage_id: "dev-env-basics",
            title: "STELLAの使い方",
            progress_percent: 20 + index * 15,
          }
        : null,
    days: offsets.map((offset, i) => ({
      date: addStudyDays(DEMO_TODAY, -offset),
      watched_sec: 300 * (((i * 3) % 10) + 1),
      completed_lessons: i % 2,
    })),
    last_study_date: offsets[0] === undefined ? null : addStudyDays(DEMO_TODAY, -offsets[0]),
    streak_current: 0,
    pending_reviews: 0,
    stumble_signals: [],
    status: index === 1 ? { kind: "idle", days: 8 } : { kind: role === "admin" ? "admin" : "ok" },
  };
});

export function UsersAdminDemo({ currentUserId }: { currentUserId: string | null }) {
  return (
    <>
      <PageHeader
        title="ユーザー"
        actions={
          <>
            <Button disabled>
              <Upload size={14} />
              CSV一括招待
            </Button>
            <Button variant="accent" disabled>
              <Plus size={14} />
              ユーザーを招待
            </Button>
          </>
        }
      />
      <Notice tone="info" className="mb-4">
        バックエンド未設定のためデモデータを表示しています。招待するには{" "}
        <code>VITE_SERVER_URL</code> を設定してください。
      </Notice>
      <UserCardList users={DEMO_CARDS} today={DEMO_TODAY} currentUserId={currentUserId} readOnly />
    </>
  );
}
