// 問12 優先度に点数を付け、未完了の項目の点数を合計する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// 定数 PRIORITY_POINTS と Priority 型は定義済み。
//
// 1. priorityPoint
//   引数: priority（Priority）
//   戻り値: number
//     PRIORITY_POINTS で priority に対応する点数
//   例: priorityPoint("high") → 3
//
// 2. priorityTotal
//   引数: tasks（readonly { priority: Priority; done: boolean }[]）
//   戻り値: number
//     done が false の項目の点数の合計。該当する項目がなければ0
//   条件:
//     - 未完了の項目ごとに priorityPoint で点数を求める
//     - 優先度が同じ項目も1件ずつ数える
//   例:
//     tasks: [
//       { priority: "middle", done: false },
//       { priority: "high", done: true },
//       { priority: "low", done: false },
//     ]
//     結果: 3
//
// 復習 問2、問4、問9、02章Q08問1、03章Q02問8

export const PRIORITY_POINTS = { high: 3, middle: 2, low: 1 } as const;

export type Priority = keyof typeof PRIORITY_POINTS;

export function priorityPoint() {}
