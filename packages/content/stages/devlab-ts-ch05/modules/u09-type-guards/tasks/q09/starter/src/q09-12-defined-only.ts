// 問12 数値を取り出し、範囲に入る値の平均を求める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. definedOnly
//   引数: values（readonly (number | undefined)[]）
//   戻り値: number[]
//     undefined を除いた配列
//   条件: 戻り値の型が value is number の型ガード関数を使う
//   例: definedOnly([1, undefined, 2]) → [1, 2]
//
// 2. meanDefined
//   引数: values（readonly (number | undefined)[]）
//   引数: min?（number）※ 下限。省略すると下限なし
//   戻り値: number | undefined
//     対象の数値がある → 対象の合計を件数で割った値
//     対象の数値がない → undefined
//   条件: definedOnly の結果から、有限で min 以上の値だけを選ぶ
//   例: meanDefined([undefined, 0, -1, 3, NaN], 0) → 1.5
//
// 復習 問5、問6、問11、05章Q02問13、05章Q03問19、05章Q07問2

export function definedOnly() {}
