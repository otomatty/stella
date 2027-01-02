// 問20 元の配列を残して票を集計し、上位の得票数を返す
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. incrementAt
//   引数: numbers（readonly number[]）
//   引数: index（number）※ 1増やす要素の位置。0から数える
//   戻り値: number[]
//     index の位置の値だけを1増やした新しい配列
//   条件: 元の配列を変えない
//   補足: map が使える
//   例: incrementAt([1, 1, 1], 1) → [1, 2, 1]
//
// 2. voteCounts
//   引数: counts（readonly number[]）※ 投票前の得票数
//   引数: votes（readonly number[]）※ 投票先の位置。0始まりの整数
//   引数: settings（{ limit?: number }）※ limit は上位の件数の上限。0以上の整数
//   戻り値: { counts: number[]; top: number[] }
//     counts → 更新後の得票数を元の順に並べた新しい配列
//     top → 重複を除いた得票数を大きい順に上位 limit 件まで
//   条件:
//     - 範囲外の票は無視する
//     - 範囲内の票は、同じ投票先でも1票ずつ incrementAt で足す
//     - limit を省略したときや undefined のときは3件まで
//     - limit が0か counts が空なら top は []
//     - 元の配列を変えない
//     - 票がなくても、得票数は新しい配列で返す
//   例:
//     counts: [1, 0, 10]
//     votes: [0, 1, 1, -1, 3]
//     settings: {}
//     結果: { counts: [2, 2, 10], top: [10, 2] }
//   例: voteCounts([3], [], { limit: 0 }) → { counts: [3], top: [] }
//   （図は Web の問題ページにあります）
//
// 復習 問7、問17、問19、02章Q01問3、02章Q02問6、02章Q04問19

export function incrementAt() {}
