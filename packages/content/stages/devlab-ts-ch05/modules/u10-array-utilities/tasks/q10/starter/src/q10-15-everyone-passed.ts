// 問15 全員が border 点以上なら true（every を使う）
//     例: everyonePassed(students, 60) → true
// 引数と戻り値には型注釈を付けてください。
// ファイル内に定義済みの Student 型を使ってください。
// 元の配列や生徒のオブジェクトは変更しないでください。
//
// 追加する関数も同じファイルから export します。
// passedGrades(students: readonly Student[], border: number): number[]
// 学年が最初に出た順に、全員が合格した学年だけを1回ずつ並べます。everyonePassed を使います。
// 例　passedGrades(Object.freeze([{name:"空",grade:1,score:60},{name:"海",grade:2,score:90},{name:"山",
//   grade:1,score:90}]),80) → [2]
//
// 復習　問4、問5、問14、05章Q04問16、05章Q07問6

export type Student = { name: string; grade: number; score: number };

export function everyonePassed() {}
