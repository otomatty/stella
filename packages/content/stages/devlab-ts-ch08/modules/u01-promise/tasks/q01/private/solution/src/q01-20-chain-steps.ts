// 問20 start から始めて、steps の関数を前から順に then でつなぎ、最後の値を返す
//     例: chainSteps(1, [n を1足す, n を2倍]) → 4 で解決する
// async と await を使わずに書いてください。
// 引数と戻り値に型注釈を付け、Promise の中身の型まで書いてください。

export function chainSteps(
  start: number,
  steps: ((n: number) => Promise<number>)[],
): Promise<number> {
  return steps.reduce((acc, step) => acc.then(step), Promise.resolve(start));
}

export function runPlans(
  starts: readonly number[],
  steps: readonly ((n: number) => Promise<number>)[],
  done: (index: number) => void,
): Promise<{ values: number[]; failures: number[] }> {
  const jobs = starts.map((start, i) =>
    chainSteps(start, [...steps]).finally(() => {
      done(i);
    }),
  );
  return Promise.allSettled(jobs).then((items) => {
    const values: number[] = [];
    const failures: number[] = [];
    for (const [i, r] of items.entries()) {
      if (r.status === "fulfilled") {
        values.push(r.value);
      } else {
        failures.push(i);
      }
    }
    return { values, failures };
  });
}
