// 問15 全員が合格した学年を調べる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Student 型は定義済み。
//
// 1. everyonePassed
//   引数: students（readonly Student[]）
//   引数: border（number）※ 合格点
//   戻り値: boolean
//     全員が border 点以上、または空の配列 → true
//     border 点未満の生徒がいる → false
//   条件:
//     - every を使う
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 80 },
//       { name: "鈴木", grade: 1, score: 60 },
//     ];
//     everyonePassed(students, 60) → true
//
// 2. passedGrades
//   引数: students（readonly Student[]）
//   引数: border（number）※ 合格点
//   戻り値: number[]
//     全員が合格した学年を最初に出た順に並べた配列。該当する学年がなければ []
//   条件:
//     - 学年ごとに everyonePassed で調べ、同じ学年は1回だけ入れる
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "海", grade: 2, score: 90 },
//       { name: "空", grade: 1, score: 60 },
//       { name: "山", grade: 1, score: 90 },
//     ];
//     passedGrades(students, 60) → [2, 1]
//
// 復習 問4、問5、問14、05章Q04問16、05章Q07問6

export type Student = { name: string; grade: number; score: number };

export function everyonePassed() {}
