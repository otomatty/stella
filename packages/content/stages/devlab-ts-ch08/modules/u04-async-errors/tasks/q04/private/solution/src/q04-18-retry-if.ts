// 問18 retry と同じだが、失敗したときに shouldRetry(error) が false なら、やり直さずにその失敗をすぐ投げる
//     例: retryIf(task, 3, (error) => error instanceof TypeError) → TypeError のときだけやり直す
// async と await を使ってください。
// 失敗は try・catch で受け止めてください。

export type Task = () => Promise<number>;

export async function retryIf(
  task: Task,
  attempts: number,
  shouldRetry: (error: unknown) => boolean,
): Promise<number> {
  if (!Number.isInteger(attempts) || attempts < 1) {
    throw new Error("attempts は1以上にしてください");
  }
  let lastError: unknown;
  for (let i = 0; i < attempts; i++) {
    try {
      return await task();
    } catch (error) {
      if (!shouldRetry(error)) {
        throw error;
      }
      lastError = error;
    }
  }
  throw lastError;
}

export async function retryStatus(
  task: Task,
  attempts: number,
  transient: (error: unknown) => boolean,
  record: (message: string) => void,
): Promise<number> {
  return await retryIf(
    async () => {
      try {
        return await task();
      } catch (error) {
        record(error instanceof Error ? error.message : "不明なエラー");
        throw error;
      }
    },
    attempts,
    transient,
  );
}
