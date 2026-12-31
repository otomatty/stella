// 問5 値の型が数値かどうかを調べる
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// isNumberValue
//   引数: value（string | number）
//   戻り値: boolean
//     value の型が number → true（NaN も含む）
//     value の型が string → false
//   条件:
//     - 引数の型にユニオン型を直接書く
//     - typeof で型を調べる
//   例: isNumberValue(NaN) → true
//   例: isNumberValue("1") → false
//
// 復習 問3、問4、01章Q06問1

export function isNumberValue() {}
