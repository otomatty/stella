// 問13 点数の高い方の優先度を返す。同じなら a
//     例: higherPriority("low", "middle") → "middle"
// 引数と戻り値に型注釈を付ける。
// 定義済みの PRIORITY_POINTS と Priority を使う。
//
// 追加する関数も同じファイルから export します。
// highest(items: readonly (Priority | null)[]): Priority | null
// null を除き、higherPriority を使って最優先のものを選びます。候補なしなら null。
// 例 highest([null,"low","high","middle"]) → "high"
//
// 復習 問5、問10、問12、03章Q01問17、03章Q03問11

export const PRIORITY_POINTS = { high: 3, middle: 2, low: 1 } as const;

export type Priority = keyof typeof PRIORITY_POINTS;

export function higherPriority() {}
