// 問17 value を length 個並べた新しい配列
//     例: filledWith(3, 0) → [0, 0, 0]
// 型変数を使い、unknown で型を置き換えないでください。
//
// 追加する関数も同じファイルから export します。
// filledRow<T>(length: number, initial: T, changes: readonly [number, T][]): T[]
// filledWith で作った配列の指定位置を順に更新します。0始まりで、負数は末尾から数えます。
// 整数以外や範囲外は無視し、同じ位置なら後勝ちです。length は0以上の整数です。
// 例 filledRow(3,0,[[0,7],[-1,3],[-3,5],[3,9],[-4,1],[0.5,3]]) → [5,0,3]
//
// 復習 問5、問11、問16、02章Q06問14、07章Q05問14

export function filledWith() {}
