// 問10 小数第1位までの文字列にする（toFixed を使う）
// 引数: n（number。小数や整数）
// 出力: n を小数第 1 位まで表した文字列（string）。整数でも "2.0" のように小数第 1 位まで付ける。toFixed を使う
// 例:
//   toFixed1(3.14159) → "3.1"
//   toFixed1(2) → "2.0"
// 条件: 引数にも戻り値にも型注釈を付ける。
// 引数の型は (number)、戻り値の型は string になる（number ではなく文字列で返す）。
//
// 追加する関数も同じファイルから export します。
// reading(n: number, offset: number): string
// 補正値 offset を足してから0〜100に収めます。toFixed1 で小数第1位まで表示して「度」を付けます。
// 例　reading(28.54,0.2) → "28.7度"
//
// 復習　問4、問9、01章Q02問7

export function toFixed1() {}
