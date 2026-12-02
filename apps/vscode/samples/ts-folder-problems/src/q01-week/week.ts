import { daysPerWeek } from "../shared/calendar";

export function nextWeek(day: number): number {
  return day + daysPerWeek - 1;
}
