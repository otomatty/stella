// 問17 { timeoutSeconds? } をミリ秒にして返す。なければ 30 秒とみなす
//     例: timeoutMs({ timeoutSeconds: 5 }) → 5000
// 引数と戻り値には型注釈を付けます。
// 値が省略されている場合は、?? で補えます。
export function timeoutMs(options: { timeoutSeconds?: number }): number {
  return (options.timeoutSeconds ?? 30) * 1000;
}

export function retryBudget(options: {
  readonly retries?: number;
  timeoutSeconds?: number;
}): number {
  const count = options.retries ?? 2;
  const ms = timeoutMs(options);
  if (count < 0 || !Number.isInteger(count) || ms < 0 || !Number.isFinite(ms)) {
    throw new Error("設定が不正です");
  }
  return ms * (count + 1);
}
