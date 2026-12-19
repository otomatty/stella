// 問20 優先度 "high"、"middle"、"low" を 3、2、1 にする
//     例: priorityWeight("middle") → 2
// 引数と戻り値に型注釈を付けます。
// switch 文で分けます。
export function priorityWeight(priority: "high" | "middle" | "low"): number {
  switch (priority) {
    case "high":
      return 3;
    case "middle":
      return 2;
    case "low":
      return 1;
  }
}

export function nextJob(
  jobs: readonly {
    title: string;
    priority: "high" | "middle" | "low";
    dueHour: number;
    done: boolean;
  }[],
  now: number,
): string | null {
  let title: string | null = null;
  let best = -1;
  let earliest = 24;
  for (const job of jobs) {
    if (!job.done) {
      const value = priorityWeight(job.priority) + (job.dueHour < now ? 2 : 0);
      if (value > best || (value === best && job.dueHour < earliest)) {
        best = value;
        earliest = job.dueHour;
        title = job.title;
      }
    }
  }
  return title;
}
