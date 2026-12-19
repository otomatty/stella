// 問20 tasks をすべて同時に呼び、{ values: 成功した値の配列, errors: 失敗の message の配列 } を返す（どちらも元の順。Error でなければ "不明なエラー"）
//     例: settleAll([1 で成功, Error("x") で失敗]) → { values: [1], errors: ["x"] } で解決する
// async と await を使ってください。
// 失敗の理由は instanceof Error で確かめてから message を読んでください。
// 失敗と成功の判定には Promise.allSettled を使ってください。

export type Task = () => Promise<number>;

export async function settleAll(
  tasks: readonly Task[],
): Promise<{ values: number[]; errors: string[] }> {
  const results = await Promise.allSettled(tasks.map(async (task) => await task()));
  const values: number[] = [];
  const errors: string[] = [];
  for (const result of results) {
    if (result.status === "fulfilled") {
      values.push(result.value);
    } else {
      const reason: unknown = result.reason;
      errors.push(reason instanceof Error ? reason.message : "不明なエラー");
    }
  }
  return { values, errors };
}

export async function settleWithRetry(
  tasks: readonly Task[],
  attempts: number,
  retryable: (reason: unknown) => boolean,
  finished: (index: number) => void,
): Promise<{ values: number[]; errors: string[] }> {
  if (!Number.isInteger(attempts) || attempts < 1) {
    throw new Error("試行回数を確認してください");
  }
  const jobs = tasks.map((task, i) => async (): Promise<number> => {
    try {
      for (let j = 1; j < attempts; j++) {
        try {
          return await task();
        } catch (error) {
          if (!retryable(error)) {
            throw error;
          }
        }
      }
      return await task();
    } finally {
      finished(i);
    }
  });
  return await settleAll(jobs);
}
