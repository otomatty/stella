import {
  DAILY_MISSIONS,
  type PointAward,
  type PointsMineResponse,
  type RecentPointEntry,
} from "@stella/shared/points";

export function pointEntryTitle(
  entry: Pick<RecentPointEntry, "kind" | "ref_key"> & { stage_title?: string | null },
): string {
  switch (entry.kind) {
    case "mission":
      return (
        DAILY_MISSIONS.find(({ id }) => entry.ref_key.endsWith(`:${id}`))?.title ?? "ミッション"
      );
    case "daily_bonus":
      return "今日の目標";
    case "streak":
      return "連続学習の節目";
    case "stage_clear":
      return entry.stage_title ? `ステージの修了「${entry.stage_title}」` : "ステージの修了";
    case "purchase":
      return entry.stage_title ? `ステージと交換「${entry.stage_title}」` : "ステージと交換";
    case "adjust":
      return "調整";
  }
}

export function signedPoints(delta: number): string {
  return `${delta > 0 ? "+" : ""}${delta.toLocaleString("ja-JP")}`;
}

export function pointAwardMessage(awards: readonly PointAward[]): string | null {
  const [first] = awards;
  if (!first) return null;
  const total = awards.reduce((sum, award) => sum + award.delta, 0);
  const more = awards.length > 1 ? ` ほか ${awards.length - 1} 件` : "";
  return `${signedPoints(total)} pt 獲得しました (${pointEntryTitle(first)}${more})`;
}

export function dailyGoalLabel(goal: PointsMineResponse["points"]["daily_goal"]): string {
  return goal.done
    ? "今日の目標を達成しました"
    : `あと ${goal.required - goal.achieved} つで +${goal.points} pt`;
}

export function exchangeButtonLabel(balance: number, price: number): string {
  return balance >= price ? "交換する" : `あと ${(price - balance).toLocaleString("ja-JP")} pt`;
}
