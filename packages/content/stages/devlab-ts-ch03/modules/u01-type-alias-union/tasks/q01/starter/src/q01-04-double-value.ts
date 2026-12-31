// 問4 数値を2倍にし、文字列を2回つなげる
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// doubleValue
//   引数: value（string | number）
//   戻り値: string | number
//     value が数値 → 2倍した値
//     value が文字列 → value を2回つなげた文字列（空文字なら空文字）
//   条件:
//     - 引数の型にユニオン型を直接書く
//     - typeof で場合を分ける
//   例: doubleValue("ab") → "abab"
//   例: doubleValue("2") → "22"
//
// 復習 問1、問3、01章Q02問4

export function doubleValue() {}
