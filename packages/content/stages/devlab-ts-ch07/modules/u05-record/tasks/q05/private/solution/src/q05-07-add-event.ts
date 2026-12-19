// 問7 schedule の day に event を足した、新しい Record<Weekday, string[]> を返す（元は変えない）
//     例: addEvent(schedule, "mon", "会議").mon → ["会議"]
// 引数と戻り値に型注釈を付けます。

export type Weekday = "mon" | "tue" | "wed" | "thu" | "fri";

export function addEvent(
  schedule: Record<Weekday, string[]>,
  day: Weekday,
  event: string,
): Record<Weekday, string[]> {
  return { ...schedule, [day]: [...schedule[day], event] };
}

export function planWeek(
  start: Record<Weekday, string[]>,
  changes: readonly [Weekday, string][],
): Record<Weekday, string[]> {
  let result = start;
  for (const [day, raw] of changes) {
    const event = raw.trim();
    if (event !== "") {
      result = addEvent(result, day, event);
    }
  }
  return result;
}
