// 問13 成功した値の合計と平均を求める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Result 型は定義済み（ok で成功と失敗を見分ける）。
//
// 1. sumOk
//   引数: results（readonly Result[]）
//   戻り値: number
//     ok が true の要素の value の合計。成功がなければ 0
//   例: sumOk([]) → 0
//
// 2. averageOk
//   引数: results（readonly Result[]）
//   戻り値: Result
//     成功がある → 成功した値の平均を value に入れた成功
//     空の配列か失敗だけ → { ok: false, error: "成功なし" }
//   条件:
//     - sumOk で求めた合計を成功の件数で割る
//     - value が 0 の成功も件数に含める
//   例:
//     results: [{ ok: true, value: 0 }, { ok: false, error: "x" }, { ok: true, value: 5 }]
//     結果: { ok: true, value: 2.5 }
//
// 復習 問10、問11、問12、03章Q03問13

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function sumOk() {}
