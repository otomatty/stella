// 問16 文字列を数値に変える
// 引数: text（数字だけの文字列）
// 出力: text を数に変えた値（number）
// 例:
//   toNumber("42") → 42
// 条件: any を使わず、引数と戻り値に具体的な型を書く。引数の型は (string)、戻り値の型は number になる。型を付け直すとエディターが知らせる誤りは、あわせて直す。
export function toNumber(text: any): any {
  return Number(text);
}
