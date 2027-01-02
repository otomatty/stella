// 問6 2つの数の平均を求め、合格かどうかを調べる
// 関数を2つ書く。1つ目の any を具体的な型に直し、処理の誤りも直す。
// 2つ目は同じファイルに追加する。
// どちらも function で宣言し、export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. meanPair
//   引数: a（number）
//   引数: b（number）
//   戻り値: number
//     2つの数の平均。負の数や0も扱い、小数は丸めない
//   例: meanPair(4, 7) → 5.5
//   例: meanPair(-1, 1) → 0
//
// 2. passPair
//   引数: a（number）※ 1つ目の点数
//   引数: b（number）※ 2つ目の点数
//   戻り値: boolean
//     丸める前の平均が60点以上 → true
//     丸める前の平均が60点未満 → false
//   条件: 平均は meanPair で求める
//   例: passPair(59, 61) → true
//   例: passPair(59, 60) → false
//
// 復習 問1、01章Q04問14

export function meanPair(a: any, b: any): any {
  return a + b / 2;
}
