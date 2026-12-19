// 問17 part が total の何パーセントかを、整数に四捨五入して返す。total を省略したら 100
//     例: percentage(25, 200) → 13
// 省略時の値は、引数に times = 2 のように書いてください。
// 必須の引数と戻り値には型注釈を付けてください。

export function percentage(part: number, total = 100): number {
  if (total <= 0) {
    throw new Error("合計が不正です");
  }
  return Math.round((part / total) * 100);
}

export function completionText(done: number, total = 100, cap = true): string {
  const value = percentage(done, total);
  const pct = cap ? Math.max(0, Math.min(100, value)) : value;
  return `${pct}%`;
}
