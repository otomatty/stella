import { addStudyDays, studyDateWeekday } from "@stella/shared/study/activity";

const weekdays = ["日", "月", "火", "水", "木", "金", "土"];

export function formatWeekDate(date: string): string {
  const [, month, day] = date.split("-");
  return `${Number(month)}月${Number(day)}日 (${weekdays[studyDateWeekday(date)]})`;
}

export function formatGoalWeek(weekStart: string): string {
  return `${formatWeekDate(weekStart)} 〜 ${formatWeekDate(addStudyDays(weekStart, 6))}`;
}

export function goalProgressPercent(count: number, target: number): number {
  return Math.min(100, (count / target) * 100);
}

export function isWeeklyGoalTarget(target: number): boolean {
  return Number.isInteger(target) && target >= 1 && target <= 1000;
}

/** 週次目標の取得・保存の応答を、新しいものだけ反映するための番号札。 */
export function createGoalResponseGate() {
  let issued = 0;
  let applied = 0;
  return {
    /** 取得を始めるときに呼ぶ。増え続ける番号を返す。 */
    start(): number {
      issued += 1;
      return issued;
    },
    /** 取得が成功したとき。反映してよければ true。 */
    accept(ticket: number): boolean {
      if (ticket <= applied) return false;
      applied = ticket;
      return true;
    },
    /** 取得が失敗したとき。失敗を表示してよければ true (状態は変えない)。 */
    acceptFailure(ticket: number): boolean {
      return applied < ticket;
    },
    /** 保存が成功したとき。それまでに始まった取得の応答をすべて捨てる。 */
    acceptSave(): void {
      applied = issued;
    },
  };
}
