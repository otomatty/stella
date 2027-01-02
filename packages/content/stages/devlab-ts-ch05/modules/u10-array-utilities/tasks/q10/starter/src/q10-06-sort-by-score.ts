// 問6 点数の高い順に生徒を並べ替える
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Student 型は定義済み。
//
// sortByScore
//   引数: students（readonly Student[]）
//   戻り値: Student[]
//     点数の高い順に生徒を並べた新しい配列
//   条件:
//     - 同じ点数の生徒は元の順を保つ
//     - 元の配列や生徒のオブジェクトは変更しない
//     - sort を使う場合は、配列をコピーしてから並べ替える
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 80 },
//       { name: "佐藤", grade: 2, score: 95 },
//       { name: "高橋", grade: 2, score: 80 },
//     ];
//     sortByScore(students) → [students[1], students[0], students[2]]
//
// 復習 問3、問4、05章Q07問15

export type Student = { name: string; grade: number; score: number };

export function sortByScore() {}
