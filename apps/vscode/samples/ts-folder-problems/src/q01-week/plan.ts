import { nextWeek } from "./week";

export function plan(day: number): string {
  return `学習予定は ${nextWeek(day)} 日です`;
}
