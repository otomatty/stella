// 問6 2つの数の平均を求める
// 2つの数の平均を返します。小数は丸めません。
// 例　meanPair(4,7) → 5.5
// any を具体的な型に直し、処理の誤りも修正してください。
//
// 追加する関数も同じファイルから export します。
// passPair(a: number, b: number): boolean
// meanPair で平均を求め、丸める前の平均が60点以上のときだけ true を返します。
// 例　passPair(59,61) → true
// 関数は function で宣言し、引数と戻り値に型注釈を付けてください。
//
// 復習　問1、01章Q04問14

export function meanPair(a: any, b: any): any {
  return a + b / 2;
}
