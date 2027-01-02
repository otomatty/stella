// 問19 配列の偶数番を合計し、注文の小計を偶数番と奇数番に分ける
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. sumEvenIndex
//   引数: numbers（readonly number[]）
//   戻り値: number
//     0番目、2番目、4番目…の要素の合計。空の配列なら0
//   補足: 要素とその位置を順に見るには forEach が使える
//   例: sumEvenIndex([1, 2, 3, 4, 5]) → 9
//   例: sumEvenIndex([]) → 0
//
// 2. alternatingTotal
//   引数: lines（readonly { price: number; count?: number }[]）※ 注文の配列
//   戻り値: { even: number; odd: number }
//     even → 0始まりの偶数番（0番目、2番目…）の小計の合計
//     odd → 奇数番（1番目、3番目…）の小計の合計
//     該当する注文がない方の合計は0
//   条件:
//     - 各注文の小計は価格 × 個数。count が undefined なら1、0なら0を使う
//     - 偶数番の合計は sumEvenIndex で求める
//   例:
//     lines: [{ price: 10, count: 2 }, { price: 3 }, { price: 8 }, { price: 20, count: 0 }]
//     結果: { even: 28, odd: 3 }
//   例: alternatingTotal([{ price: 5 }]) → { even: 5, odd: 0 }
//   （図は Web の問題ページにあります）
//
// 復習 問1、問7、問16、02章Q01問9、02章Q02問12

export function sumEvenIndex() {}
