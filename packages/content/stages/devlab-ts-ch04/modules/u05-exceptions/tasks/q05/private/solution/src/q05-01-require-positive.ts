// 問1 0 より大きければそのまま返す。そうでなければ "正の数が必要です" の Error を投げる
//     例: requirePositive(3) → 3
// 引数と戻り値に型注釈を付けます。
// 例外は throw new Error("メッセージ") で投げます。
export function requirePositive(n: number): number {
  if (!(n > 0)) {
    throw new Error("正の数が必要です");
  }
  return n;
}
