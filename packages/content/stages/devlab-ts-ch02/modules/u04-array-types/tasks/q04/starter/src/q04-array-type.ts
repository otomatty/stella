// 問題
// 次の4つの関数を書いてください。
// 引数の配列は、関数の中で書き換えないことを示すために readonly number[] にすること。
//
// 1. sum(numbers)       合計を返す。空の配列なら 0
// 2. max(numbers)       最大値を返す。空の配列なら Error を投げる
// 3. doubleAll(numbers) すべての要素を2倍にした新しい配列を返す
// 4. positives(numbers) 0より大きい要素だけを集めた新しい配列を返す
//
// ヒント: for-of、map、filter が使える。Math.max(...numbers) という書き方もある
//
// 追加する関数も同じファイルから export します。
// bonusStats(rows: readonly { score: number; bonus?: number }[]): { count: number; best: number; mean: number }
// 得点に加点（省略なら0）を足し、正の結果だけを2倍にします。
// 対象の件数、最高点、整数に四捨五入した平均を返します。対象なしなら3つとも0。
// 上の4関数を組み合わせ、入力は変更しません。
// 例 bonusStats([{score:-1,bonus:3},{score:4},{score:3,bonus:-3},{score:4}]) → {count:3,best:8,mean:7}
//
// 復習 問12、問14、問16、01章Q04問1、02章Q01問16、02章Q02問12

export function sum() {}

export function max() {}

export function doubleAll() {}

export function positives() {}
