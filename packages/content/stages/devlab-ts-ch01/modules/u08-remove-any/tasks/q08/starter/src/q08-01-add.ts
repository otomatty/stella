// 問1 2つの数を足す
// 引数と戻り値の any を具体的な型に直す。
// エディターが知らせる誤りがあれば直す。
//
// add
//   引数: a（number）
//   引数: b（number）
//   戻り値: number
//     2つの数の合計。負の数や小数も足せる
//   例: add(2, 3) → 5
//   例: add(-2, 0) → -2

export function add(a: any, b: any): any {
  return a + b;
}
