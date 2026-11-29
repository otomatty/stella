import type { IntegrationProgress } from "../integrations/types.js";

export interface LearnerGroup {
  id: string;
  name: string;
  memberCount: number;
  shareProgress: boolean;
  shareActivity: boolean;
}

export interface GroupPeerProgress {
  group: Pick<LearnerGroup, "id" | "name">;
  /** グループが活動を共有しているときだけ直近24時間を表示する。 */
  showsRecent: boolean;
  /**
   * 見ている本人のスキルツリーに出る公開中のグループステージ。
   * 親 (`stages.parent`) が先、同じ段は題名順。
   */
  stages: { id: string; title: string }[];
  /** 公開中のグループステージのうち、本人に見えないものが 1 つ以上ある。 */
  hasHiddenStages: boolean;
  members: {
    name: string;
    avatarUrl: string | null;
    isMe: boolean;
    /**
     * 見えないステージを始めている (受講登録・レッスン完了・課題合格のいずれか)。
     * 見ている本人は常に false。見えないステージの ID・題名・割合は付けない。
     */
    ahead: boolean;
    /** 見えるステージで直近24時間に完了した数。活動を共有しない場合は null。 */
    recent: { lessons: number; problems: number; tasks: number } | null;
    stages: {
      id: string;
      percent: number;
      cleared: boolean;
      /** 24時間前の割合。recent が null の場合は percent と同じ。 */
      percentDayAgo: number;
    }[];
  }[];
}

export interface GroupWeeklyGoal {
  weekStart: string;
  target: number | null;
  count: number;
  achieved: boolean;
}

export type GroupWeeklyGoalResult = GroupWeeklyGoal & { target: number };

export interface LearnerGroupWeeklyGoal extends GroupWeeklyGoal {
  previous: GroupWeeklyGoalResult | null;
}

export interface AdminGroupWeeklyGoal extends GroupWeeklyGoal {
  setThisWeek: boolean;
  history: GroupWeeklyGoalResult[];
}

export interface GroupTimelineEvent {
  key: string;
  kind: "stage_start" | "stage_clear" | "task_pass" | "ahead" | "goal_achieved";
  /** 出来事の時刻 (Unix ミリ秒)。 */
  at: number;
  /** 日本時間の日付 (YYYY-MM-DD)。 */
  date: string;
  member: { name: string; avatarUrl: string | null; isMe: boolean } | null;
  goal: Pick<GroupWeeklyGoalResult, "weekStart" | "target" | "count"> | null;
  stage: { id: string; title: string; color: string; thumbnailPath: string | null } | null;
  task: { id: string; title: string } | null;
  reflection: string | null;
  reactions: {
    emoji: string;
    count: number;
    reactors: { name: string; avatarUrl: string | null }[];
    mine: boolean;
  }[];
}

export interface GroupTimeline {
  group: Pick<LearnerGroup, "id" | "name">;
  events: GroupTimelineEvent[];
  nextCursor: string | null;
}

export interface AdminGroupProgress extends IntegrationProgress {
  members: (IntegrationProgress["members"][number] & { avatarUrl: string | null })[];
}

export interface GroupReflections {
  reflections: {
    submissionId: string;
    name: string;
    avatarUrl: string | null;
    stageTitle: string;
    taskTitle: string;
    submittedAt: number;
    reflection: string;
    hidden: boolean;
  }[];
  nextCursor: string | null;
}
