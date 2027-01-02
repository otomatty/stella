// 問2 生徒の平均点を求める
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Student 型は定義済み。
//
// averageScore
//   引数: students（readonly Student[]）
//   戻り値: number
//     生徒がいる → 点数の合計を人数で割った値
//     空の配列 → 0
//   条件:
//     - 0点の生徒も、同じ名前の生徒もそれぞれ数える
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 80 },
//       { name: "佐藤", grade: 2, score: 90 },
//     ];
//     averageScore(students) → 85
//
// 復習 問1、05章Q02問13

export type Student = { name: string; grade: number; score: number };

export function averageScore() {}
