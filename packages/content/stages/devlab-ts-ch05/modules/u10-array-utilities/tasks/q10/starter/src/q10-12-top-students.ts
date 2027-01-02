// 問12 点数が上位の生徒を選ぶ
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Student 型は定義済み。
//
// 1. topStudents
//   引数: students（readonly Student[]）
//   引数: n（number）※ 選ぶ人数。0以上の整数
//   戻り値: Student[]
//     点数の高い順に最大 n 人を並べた配列
//   条件:
//     - 同点なら元の順を保つ
//     - 元の配列や生徒のオブジェクトは変更しない
//     - sort を使う場合は、配列をコピーしてから並べ替える
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 80 },
//       { name: "佐藤", grade: 2, score: 95 },
//     ];
//     topStudents(students, 1) → [students[1]]
//
// 2. topGrade
//   引数: students（readonly Student[]）
//   引数: count（number）※ 選ぶ人数。0以上の整数
//   引数: grade?（number）※ 対象の学年。省略すると全学年
//   戻り値: string[]
//     対象から上位 count 人までの名前を点数の高い順に並べた配列。count が 0 なら []
//   条件:
//     - grade を指定したら、その学年の生徒を選ぶ
//     - 上位の生徒は topStudents で選び、同点なら元の順を保つ
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "空", grade: 1, score: 60 },
//       { name: "海", grade: 2, score: 90 },
//       { name: "山", grade: 1, score: 90 },
//     ];
//     topGrade(students, 1) → ["海"]
//     topGrade(students, 2, 1) → ["山", "空"]
//
// 復習 問4、問6、問7、05章Q03問19、05章Q07問15

export type Student = { name: string; grade: number; score: number };

export function topStudents() {}
