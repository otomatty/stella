// 問4 { age? } を「◯歳」にする
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// ageText
//   引数: person（{ age?: number }）
//   戻り値: string
//     age が数値（0も含む） → "30歳" の形
//     age が undefined → "年齢不明"
//   条件: undefined と比較して調べる
//   例: ageText({ age: 30 }) → "30歳"
//   例: ageText({ age: 0 }) → "0歳"
//
// 復習 問1、問3、02章Q01問2

export function ageText() {}
