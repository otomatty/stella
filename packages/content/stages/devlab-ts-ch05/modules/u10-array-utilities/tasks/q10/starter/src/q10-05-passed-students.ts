// 問5 合格点に達した生徒を集める
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Student 型は定義済み。
//
// passedStudents
//   引数: students（readonly Student[]）
//   引数: border（number）※ 合格点
//   戻り値: Student[]
//     border 点以上の生徒を入力順に並べた配列。該当者がいなければ []
//   条件: 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 70 },
//       { name: "鈴木", grade: 1, score: 60 },
//     ];
//     passedStudents(students, 70) → [students[0]]
//
// 復習 問2、問4、05章Q04問16

export type Student = { name: string; grade: number; score: number };

export function passedStudents() {}
