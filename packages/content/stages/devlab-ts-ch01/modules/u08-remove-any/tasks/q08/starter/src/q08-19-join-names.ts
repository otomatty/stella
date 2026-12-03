// 問19 2人の名前を「・」でつなぐ
// 引数: a、b（2人の名前の文字列）
// 出力: a、全角の中点「・」、b の順につないだ文字列（string）
// 例:
//   joinNames("山田", "佐藤") → "山田・佐藤"
// 条件: any を使わず、引数と戻り値に具体的な型を書く。引数の型は (string, string)、戻り値の型は string になる。型を付け直すとエディターが知らせる誤りは、あわせて直す。
export function joinNames(a: any, b: any): any {
  return a + "・" + b;
}
