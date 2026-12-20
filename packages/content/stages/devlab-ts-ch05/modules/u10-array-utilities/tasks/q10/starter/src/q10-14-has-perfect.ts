// 問14 100点の生徒が1人でもいれば true（some を使う）
//     例: hasPerfect(students) → false
// 引数と戻り値には型注釈を付けてください。
// ファイル内に定義済みの Student 型を使ってください。
// 元の配列や生徒のオブジェクトは変更しないでください。
//
// 追加する関数も同じファイルから export します。
// perfectGrades(students: readonly Student[]): number[]
// 満点の人がいる学年を、重複なしの昇順で返します。各学年の判定には hasPerfect を使います。
// 例 perfectGrades([{name:"a",grade:2,score:100},{name:"b",grade:1,score:100},{name:"c",grade:2,
//   score:100}]) → [1,2]
//
// 復習 問3、問4、問11、05章Q05問20、05章Q07問5

export type Student = { name: string; grade: number; score: number };

export function hasPerfect() {}
