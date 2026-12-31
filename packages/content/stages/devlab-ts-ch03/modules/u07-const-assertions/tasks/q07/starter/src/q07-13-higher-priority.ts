// 問13 点数を比べて最も高い優先度を選ぶ
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// 定数 PRIORITY_POINTS と Priority 型は定義済み。
//
// 1. higherPriority
//   引数: a（Priority）
//   引数: b（Priority）
//   戻り値: Priority
//     a の点数が b 以上（同じ点数も含む） → a
//     b の点数の方が高い → b
//   条件: 点数は PRIORITY_POINTS から読む
//   例: higherPriority("low", "middle") → "middle"
//
// 2. highest
//   引数: items（readonly (Priority | null)[]）
//   戻り値: Priority | null
//     優先度が1件以上ある → 点数が最も高い優先度
//     優先度がない → null
//   条件: null を除き、higherPriority で候補を比べる
//   例: highest([null, "low", "high", "middle"]) → "high"
//   例: highest([null]) → null
//
// 復習 問5、問10、問12、03章Q01問17、03章Q03問11

export const PRIORITY_POINTS = { high: 3, middle: 2, low: 1 } as const;

export type Priority = keyof typeof PRIORITY_POINTS;

export function higherPriority() {}
