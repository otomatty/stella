import { addStudyDays } from "../study/activity.js";

export const DAILY_MISSIONS = [
  { id: "lesson", title: "レッスンを 1 つ完了する", points: 10, target: 1 },
  { id: "review", title: "復習を 5 問解く", points: 10, target: 5 },
  { id: "task", title: "課題か問題を 1 つ提出する", points: 10, target: 1 },
] as const;

export const DAILY_GOAL = { required: 2, points: 20 } as const;
export const POINT_LEDGER_KINDS = [
  "mission",
  "daily_bonus",
  "streak",
  "stage_clear",
  "purchase",
  "adjust",
] as const;
export const POINT_AWARD_WINDOW_DAYS = 7;
export const POINT_STREAK_LOOKBACK_DAYS = 365;

const EARLY_MILESTONES = [
  { days: 3, points: 10 },
  { days: 7, points: 30 },
  { days: 14, points: 50 },
];
const REPEATING_MILESTONE = { days: 30, points: 100 };
const STAGE_CLEAR_POINTS = 100;

type MissionId = (typeof DAILY_MISSIONS)[number]["id"];
export type MissionCounts = Record<MissionId, number>;

export type PointLedgerKind = (typeof POINT_LEDGER_KINDS)[number];
type PointAwardKind = Exclude<PointLedgerKind, "purchase" | "adjust">;

export interface PointAward {
  kind: PointAwardKind;
  ref_key: string;
  delta: number;
  study_date: string;
  stage_id: string | null;
}

export interface RecentPointEntry extends Omit<PointAward, "kind" | "study_date"> {
  kind: PointLedgerKind;
  study_date: string | null;
  stage_title: string | null;
  created_at: string;
}

interface Milestone {
  days: number;
  points: number;
}

export interface PointsMineResponse {
  points: ReturnType<typeof dailyMissionProgress> & {
    balance: number;
    earned_total: number;
    today: string;
    streak: { current: number; next_milestone: ReturnType<typeof nextStreakMilestone> };
    awarded: PointAward[];
    recent: RecentPointEntry[];
  };
}

export function dailyMissionProgress(counts?: MissionCounts) {
  const missions = DAILY_MISSIONS.map((mission) => {
    const current = counts?.[mission.id] ?? 0;
    return { ...mission, current, done: current >= mission.target };
  });
  const achieved = missions.filter((mission) => mission.done).length;
  return {
    missions,
    daily_goal: { ...DAILY_GOAL, achieved, done: achieved >= DAILY_GOAL.required },
  };
}

export function nextStreakMilestone(current: number): Milestone & { days_remaining: number } {
  const milestone = EARLY_MILESTONES.find(({ days }) => days > current) ?? {
    days: (Math.floor(current / REPEATING_MILESTONE.days) + 1) * REPEATING_MILESTONE.days,
    points: REPEATING_MILESTONE.points,
  };
  return { ...milestone, days_remaining: milestone.days - current };
}

export function previousStreakMilestone(nextDays: number): number {
  if (nextDays > REPEATING_MILESTONE.days) return nextDays - REPEATING_MILESTONE.days;
  return EARLY_MILESTONES.reduce((previous, { days }) => (days < nextDays ? days : previous), 0);
}

function streakMilestonePoints(days: number): number | undefined {
  return days > 0 && days % REPEATING_MILESTONE.days === 0
    ? REPEATING_MILESTONE.points
    : EARLY_MILESTONES.find((milestone) => milestone.days === days)?.points;
}

export function pointAwardWindowStart(today: string, startedOn: string): string {
  const oldest = addStudyDays(today, 1 - POINT_AWARD_WINDOW_DAYS);
  return startedOn > oldest ? startedOn : oldest;
}

/** 指定日に学習があり、その日まで続いた日数。 */
export function streakEndingOn(activeDays: ReadonlySet<string>, date: string): number {
  let days = 0;
  for (let day = date; activeDays.has(day); day = addStudyDays(day, -1)) {
    days++;
  }
  return days;
}

export function evaluatePointAwards(input: {
  today: string;
  startedOn: string;
  facts: ReadonlyMap<string, MissionCounts>;
  activeDays: ReadonlySet<string>;
  /** 365 日の履歴の直前まで続いていた日数。 */
  precedingStreak?: number;
  stageClears: readonly { stage_id: string; study_date: string }[];
}): PointAward[] {
  const { today, startedOn, facts, activeDays, stageClears, precedingStreak = 0 } = input;
  const oldest = addStudyDays(today, 1 - POINT_STREAK_LOOKBACK_DAYS);
  const from = pointAwardWindowStart(today, startedOn);
  const awards: PointAward[] = [];

  for (let date = from; date <= today; date = addStudyDays(date, 1)) {
    const { missions, daily_goal } = dailyMissionProgress(facts.get(date));
    for (const mission of missions) {
      if (mission.done) {
        awards.push({
          kind: "mission",
          ref_key: `${date}:${mission.id}`,
          delta: mission.points,
          study_date: date,
          stage_id: null,
        });
      }
    }
    if (daily_goal.done) {
      awards.push({
        kind: "daily_bonus",
        ref_key: date,
        delta: daily_goal.points,
        study_date: date,
        stage_id: null,
      });
    }

    const days = streakEndingOn(activeDays, date);
    const reachesHistoryStart = addStudyDays(date, 1 - days) === oldest;
    const points = streakMilestonePoints(days + (reachesHistoryStart ? precedingStreak : 0));
    if (points !== undefined) {
      awards.push({
        kind: "streak",
        ref_key: date,
        delta: points,
        study_date: date,
        stage_id: null,
      });
    }
  }

  for (const { stage_id, study_date } of stageClears) {
    if (study_date >= startedOn && study_date <= today) {
      awards.push({
        kind: "stage_clear",
        ref_key: stage_id,
        delta: STAGE_CLEAR_POINTS,
        study_date,
        stage_id,
      });
    }
  }
  return awards;
}

export function pendingPointAwards(
  awards: readonly PointAward[],
  existing: readonly Pick<RecentPointEntry, "kind" | "ref_key">[],
): PointAward[] {
  const keys = new Set(existing.map(({ kind, ref_key }) => `${kind}:${ref_key}`));
  return awards.filter(({ kind, ref_key }) => !keys.has(`${kind}:${ref_key}`));
}

export interface StagePurchaseOffer {
  stage_id: string;
  slug: string;
  title: string;
  category: string;
  can_do: string | null;
  color: string | null;
  thumbnail_path: string | null;
  has_thumbnail: boolean;
  price: number;
  affordable: boolean;
}

export interface StageOffersMineResponse {
  stage_offers: { balance: number; offers: StagePurchaseOffer[] };
}

export interface StagePurchaseResponse {
  purchase: { stage_id: string; price_paid: number; balance: number };
}

export interface AdminStageOffersResponse {
  stage_offers: {
    stage_id: string;
    slug: string;
    title: string;
    status: "draft" | "published" | "archived";
    mode: "purchase" | "auto";
    price: number;
    updated_by: string | null;
    created_at: string;
    updated_at: string;
    purchase_count: number;
    auto_count: number;
  }[];
}
