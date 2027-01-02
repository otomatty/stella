// 問題
// 得点を集計する関数を4つ書く。
// Scores 型は定義済み（名前と得点の組）。
// すべて export する。引数と戻り値に型注釈を付ける。
//
// 1. totalScore
//   引数: scores（Scores）
//   戻り値: number
//     全員の得点の合計。scores が空なら0
//   補足: Object.values が使える
//   例: totalScore({ 山田: 72, 佐藤: 91 }) → 163
//   例: totalScore({}) → 0
//
// 2. topScorer
//   引数: scores（Scores）
//   戻り値: string | undefined
//     scores が空 → undefined
//     それ以外 → 最高得点の人の名前
//   条件: 最高得点が同じ人がいれば、先に出てきた人を選ぶ
//   補足: Object.entries が使える
//   例: topScorer({ 山田: 72, 佐藤: 91 }) → "佐藤"
//   例: topScorer({ 山田: 91, 佐藤: 91 }) → "山田"
//
// 3. passedNames
//   引数: scores（Scores）
//   引数: border（number）※ 合格に必要な最低点
//   戻り値: string[]
//     border 以上の人の名前を、出てきた順に並べた配列。合格者がいなければ []
//   補足: Object.entries が使える
//   例: passedNames({ 山田: 70, 佐藤: 91, 鈴木: 58 }, 70) → ["山田", "佐藤"]
//   例: passedNames({ 山田: 69 }, 70) → []
//
// 4. classSummary
//   引数: scores（Scores）
//   引数: border（number）※ 合格に必要な最低点
//   戻り値: { mean: number; winner: string | undefined; passed: string[] }
//     mean → 全員の平均点。小数第2位を四捨五入して小数第1位まで。空なら0
//     winner → 全員の中での最高得点の人の名前。空なら undefined
//     passed → 合格者の名前を得点の高い順に並べた配列。いなければ []
//   条件:
//     - 合計は totalScore、最高得点の人は topScorer で求める
//     - 合格者は passedNames で求め、同点なら元の順番を保つ
//     - 元の scores を変えない
//   補足: 人数を数えるのに Object.keys が使える
//   例:
//     scores: { a: 70, b: 90, c: 90 }
//     border: 70
//     結果: { mean: 83.3, winner: "b", passed: ["b", "c", "a"] }
//   例: classSummary({}, 80) → { mean: 0, winner: undefined, passed: [] }
//
// 復習 02章Q04問14、02章Q05問9、02章Q06問17、02章Q08問10、02章Q08問18

export type Scores = { [name: string]: number };

export function totalScore() {}

export function topScorer() {}

export function passedNames() {}
