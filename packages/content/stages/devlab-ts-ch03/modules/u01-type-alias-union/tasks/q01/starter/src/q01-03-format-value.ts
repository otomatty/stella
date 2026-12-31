// 問3 数値の小数点以下を2桁にそろえる
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// formatValue
//   引数: value（string | number）
//   戻り値: string
//     value が数値 → 小数点以下が2桁の文字列
//     value が文字列 → 数字のように見えてもそのまま
//   条件:
//     - 引数の型にユニオン型を直接書く
//     - typeof で場合を分ける
//     - 数値には toFixed(2) を使う
//   例: formatValue(3.14159) → "3.14"
//   例: formatValue("1.235") → "1.235"
//
// 復習 問1、問2、01章Q04問10

export function formatValue() {}
