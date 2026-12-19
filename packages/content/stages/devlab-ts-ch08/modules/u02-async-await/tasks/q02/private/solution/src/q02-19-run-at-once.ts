// 問19 tasks をすべて一度に呼び、Promise.all で待って、結果の配列を返す
//     例: runAtOnce([a を返す task, b を返す task]) → ["a", "b"] で解決する
// async と await を使ってください。
// 戻り値の型は Promise<…> と明記してください。

export async function runAtOnce(tasks: readonly (() => Promise<string>)[]): Promise<string[]> {
  return await Promise.all(tasks.map((task) => task()));
}

export async function parallelResults(
  tasks: readonly (() => Promise<string>)[],
): Promise<{ values: string[]; failed: number[] }> {
  const failed: number[] = [];
  const jobs = tasks.map((fn, i) => async (): Promise<string> => {
    try {
      return await fn();
    } catch {
      failed.push(i);
      return "";
    }
  });
  const values = await runAtOnce(jobs);
  return {
    values: values.filter((_, i) => !failed.includes(i)),
    failed: failed.sort((a, b) => a - b),
  };
}
