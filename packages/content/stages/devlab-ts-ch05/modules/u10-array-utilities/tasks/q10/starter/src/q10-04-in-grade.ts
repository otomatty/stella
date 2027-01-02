// 問4 指定した学年の生徒を集める
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Student 型は定義済み。
//
// inGrade
//   引数: students（readonly Student[]）
//   引数: grade（number）※ 選ぶ学年
//   戻り値: Student[]
//     grade 年生の生徒を入力順に並べた配列。該当者がいなければ []
//   条件:
//     - 同じ名前の生徒もそれぞれ残す
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 80 },
//       { name: "佐藤", grade: 2, score: 95 },
//       { name: "鈴木", grade: 1, score: 60 },
//     ];
//     inGrade(students, 1) → [students[0], students[2]]
//
// 復習 問1、問3、05章Q07問2

export type Student = { name: string; grade: number; score: number };

export function inGrade() {}
