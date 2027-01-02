// 問9 学年ごとの人数を数える
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Student 型は定義済み。
//
// countByGrade
//   引数: students（readonly Student[]）
//   戻り値: { [grade: string]: number }
//     学年をキーに人数を入れたオブジェクト。空の配列なら {}
//   条件:
//     - キーは学年を文字列にした値
//     - 同じ名前の生徒もそれぞれ数える
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 80 },
//       { name: "佐藤", grade: 2, score: 95 },
//       { name: "鈴木", grade: 1, score: 60 },
//     ];
//     countByGrade(students) → { "1": 2, "2": 1 }
//
// 復習 問4、問8、05章Q07問4

export type Student = { name: string; grade: number; score: number };

export function countByGrade() {}
