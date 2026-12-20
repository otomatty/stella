// 問16 点数の合計
//     例: totalScore(students) → 235
// 引数と戻り値には型注釈を付けてください。
// ファイル内に定義済みの Student 型を使ってください。
// 元の配列や生徒のオブジェクトは変更しないでください。
//
// 追加する関数も同じファイルから export します。
// meanOf(students: readonly Student[], accept: (student: Student) => boolean): number | undefined
// accept に合った人だけの平均を totalScore で計算し、小数第1位まで四捨五入します。該当なしは undefined。
// 判定は入力順に1回ずつです。
// 例 meanOf(Object.freeze([{name:"空",grade:1,score:60},{name:"海",grade:2,score:90},{name:"山",
//   grade:1,score:90}]),s=>s.grade===1) → 75
//
// 復習 問2、問5、問10、05章Q02問13、05章Q07問4

export type Student = { name: string; grade: number; score: number };

export function totalScore() {}
