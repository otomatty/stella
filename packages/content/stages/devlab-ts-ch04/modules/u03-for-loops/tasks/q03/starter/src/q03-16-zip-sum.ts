// 問16 同じ位置の数を組にして、日ごとの収支を積み上げる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. zipSum
//   引数: a（readonly number[]）
//   引数: b（readonly number[]）
//   戻り値: number[]
//     同じ番号の要素どうしを足した値を順に並べた配列
//   条件:
//     - function で宣言し、番号も使うところは for か for-of で繰り返す
//     - 長さは短い配列に合わせる
//     - map、filter、reduce、forEach は使わない
//   例: zipSum([1, 2, 3], [10, 20]) → [11, 22]
//
// 2. dailyBalance
//   引数: sales（readonly number[]）※ 日ごとの売上
//   引数: fees（readonly number[]）※ 日ごとの経費
//   戻り値: number[]
//     売上から経費を引いた値を先頭から累計し、各日までの累計を並べた配列
//     売上と経費がそろう日まで並べる。そろう日がなければ []
//   条件: 経費の符号を反転して zipSum に渡す
//   例: dailyBalance([8, 2, 9], [1, 5]) → [7, 4]
//   例: dailyBalance([2], [3, 8]) → [-1]
//
// 復習 問4、問13、問15、02章Q04問19、04章Q01問11

export function zipSum() {}
