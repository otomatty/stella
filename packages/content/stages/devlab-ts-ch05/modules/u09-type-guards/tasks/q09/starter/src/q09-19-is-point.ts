// 問19 座標の形を確かめ、条件に合う点を集める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. isPoint
//   引数: value（unknown）
//   戻り値: value is { x: number; y: number }
//     null でないオブジェクトで、x と y が数値（NaN も含む） → true
//     それ以外 → false
//   条件: any は使わない
//   例: isPoint({ x: NaN, y: 0 }) → true
//   例: isPoint({ x: 1 }) → false
//
// 2. validPoints
//   引数: values（readonly unknown[]）
//   引数: accept（(x: number, y: number) => boolean）※ 有限な点を受け取り、採用するかを返す
//   戻り値: [number, number][]
//     accept が true を返した点を [x, y] にして入力順に並べた配列
//   条件:
//     - isPoint で型を確かめ、x と y が両方とも有限な点だけを調べる
//     - accept は対象の点ごとに、入力順に1回ずつ呼ぶ
//     - any は使わない
//   例: validPoints([{ x: 0, y: 1 }, null, { x: 2, y: 1 }], (x, y) => x < y) → [[0, 1]]
//
// 復習 問7、問17、問18、05章Q06問18、05章Q07問2

export function isPoint() {}
