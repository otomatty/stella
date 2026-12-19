// 問20 tasks を前から順番に呼び、失敗したらそこで止めて、それまでに成功した結果の配列を返す（失敗は投げない）
//     例: untilFailure([a, 失敗する task, c]) → ["a"] で解決し、c は呼ばない
// async と await を使ってください。
// 戻り値の型は Promise<…> と明記してください。
// 失敗は try・catch で受け止めてください。

export async function untilFailure(tasks: readonly (() => Promise<string>)[]): Promise<string[]> {
  const results: string[] = [];
  for (const task of tasks) {
    try {
      results.push(await task());
    } catch {
      break;
    }
  }
  return results;
}

export async function batchUntilFailure(
  groups: readonly (readonly (() => Promise<string>)[])[],
  done: (index: number) => void,
): Promise<{ values: string[]; stoppedAt: number | undefined }> {
  const values: string[] = [];
  for (const [index, group] of groups.entries()) {
    const results = await Promise.allSettled(group.map(async (task) => await task()));
    done(index);
    if (results.some((r) => r.status === "rejected")) {
      return { values, stoppedAt: index };
    }
    for (const result of results) {
      if (result.status === "fulfilled") {
        values.push(result.value);
      }
    }
  }
  return { values, stoppedAt: undefined };
}
