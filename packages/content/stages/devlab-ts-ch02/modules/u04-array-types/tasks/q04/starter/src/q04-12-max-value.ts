// 問12 最大値とその出現回数を返す
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. maxValue
//   引数: numbers（readonly number[]）
//   戻り値: number
//     空の配列 → Error を投げる（メッセージは自由）
//     それ以外 → 最大値（負の数だけでも同じ）
//   条件: 元の配列を変えない
//   例: maxValue([3, 9, 2]) → 9
//   例: maxValue([-4]) → -4
//
// 2. peak
//   引数: values（readonly number[]）
//   戻り値: { max: number; count: number }
//     max → maxValue で求めた最大値
//     count → 最大値と同じ要素の数
//   条件:
//     - 空の配列なら Error を投げる（メッセージは自由）
//     - 元の配列を変えない
//   例: peak([2, 3, 1, 3]) → { max: 3, count: 2 }
//   例: peak([0, 0, 0]) → { max: 0, count: 3 }
//   （図は Web の問題ページにあります）
//
// 復習 問1、問5、問9、02章Q01問3、02章Q02問11

export function maxValue() {}
