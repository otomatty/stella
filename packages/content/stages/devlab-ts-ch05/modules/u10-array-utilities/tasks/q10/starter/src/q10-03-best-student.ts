// 問3 最も点数が高い生徒を選ぶ
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Student 型は定義済み。
//
// bestStudent
//   引数: students（readonly Student[]）
//   戻り値: Student | undefined
//     生徒がいる → 最高点の生徒をそのまま（同じオブジェクト）返す
//     空の配列 → undefined
//   条件:
//     - 最高点の生徒が複数いれば、入力で最初の生徒を選ぶ
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 95 },
//       { name: "佐藤", grade: 2, score: 95 },
//     ];
//     bestStudent(students) → students[0]
//
// 復習 問1、問2、05章Q07問14

export type Student = { name: string; grade: number; score: number };

export function bestStudent() {}
