// 問題
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. roundTo
//   引数: value（number）※ 丸めたい数
//   引数: digits（number）※ 小数点以下に残す桁の数
//   戻り値: number
//     value が NaN、Infinity、-Infinity のいずれか → Error を投げる
//     digits が0〜10の整数以外 → Error を投げる
//     それ以外 → value を小数第 digits 位までに四捨五入した値
//   条件:
//     - digits が0なら整数に四捨五入する
//     - Error は throw new Error で投げる（メッセージは自由）
//   補足: Math.round、Number.isFinite、Number.isInteger が使える
//   例: roundTo(3.14159, 2) → 3.14
//   例: roundTo(1, 1.5) → Error を投げる
//
// 2. percent
//   引数: part（number）※ 割合を求めたい量
//   引数: total（number）※ 全体の量
//   戻り値: number
//     total が0か、割合が有限でない → Error を投げる
//     それ以外 → part が total の何パーセントかを小数第1位までに四捨五入した値
//   条件:
//     - 丸めには roundTo を使う
//     - Error のメッセージは自由
//   例: percent(1, 3) → 33.3
//   例: percent(1, 0) → Error を投げる
//
// 復習 問13、問19、問20、01章Q02問16

export function roundTo() {}

export function percent() {}
