// 問6 文字列で受け取った値を数値に変える
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// toNumberValue
//   引数: value（string | number）
//   戻り値: number
//     value が数値 → そのまま
//     value が文字列 → 変換した数値。変換できなければ NaN
//   条件:
//     - 引数の型にユニオン型を直接書く
//     - typeof で場合を分ける
//     - 文字列は Number で変換する
//   例: toNumberValue("12") → 12
//   例: toNumberValue("bad") → NaN
//
// 復習 問1、問5、01章Q08問16

export function toNumberValue() {}
