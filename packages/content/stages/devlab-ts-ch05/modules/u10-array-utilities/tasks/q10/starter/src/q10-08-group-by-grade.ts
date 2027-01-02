// 問8 生徒を学年ごとにまとめる
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Student 型は定義済み。
//
// groupByGrade
//   引数: students（readonly Student[]）
//   戻り値: { [grade: string]: Student[] }
//     学年をキーに、その学年の生徒を入力順にまとめたオブジェクト。空の配列なら {}
//   条件:
//     - キーは "1"、"2" のように学年を文字列にした値
//     - 同じ名前の生徒もそれぞれ残す
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 80 },
//       { name: "佐藤", grade: 2, score: 95 },
//       { name: "鈴木", grade: 1, score: 60 },
//     ];
//     groupByGrade(students) → { "1": [students[0], students[2]], "2": [students[1]] }
//
// 復習 問1、問4、02章Q08問15

export type Student = { name: string; grade: number; score: number };

export function groupByGrade() {}
