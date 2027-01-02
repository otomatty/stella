// 問14 満点の生徒がいるか学年ごとに調べる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Student 型は定義済み。
//
// 1. hasPerfect
//   引数: students（readonly Student[]）
//   戻り値: boolean
//     100点の生徒が1人でもいる → true
//     100点の生徒がいない → false
//   条件:
//     - some を使う
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 99 },
//       { name: "佐藤", grade: 2, score: 100 },
//     ];
//     hasPerfect(students) → true
//
// 2. perfectGrades
//   引数: students（readonly Student[]）
//   戻り値: number[]
//     満点の生徒がいる学年を小さい順に並べた配列。該当する学年がなければ []
//   条件:
//     - 学年ごとに hasPerfect で調べ、学年の重複は除く
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "空", grade: 2, score: 100 },
//       { name: "海", grade: 1, score: 100 },
//       { name: "山", grade: 2, score: 100 },
//     ];
//     perfectGrades(students) → [1, 2]
//
// 復習 問3、問4、問11、05章Q05問20、05章Q07問5

export type Student = { name: string; grade: number; score: number };

export function hasPerfect() {}
