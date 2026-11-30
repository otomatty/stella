import { addStudyDays, studyDateStartMs, studyDateWeekday } from "./activity.js";

export function isStudyDate(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(studyDateStartMs(value)) &&
    addStudyDays(value, 0) === value
  );
}

/** 日本時間の月曜始まりの週。 */
export function studyWeekStart(date: string): string {
  return addStudyDays(date, -((studyDateWeekday(date) + 6) % 7));
}
