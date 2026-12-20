// 問11 border 点以上の生徒とそれ以外に分け、[合格の配列, 不合格の配列] を返す
//     例: splitByPass(students, 70) → [[山田], [鈴木]]
// 引数と戻り値には型注釈を付けてください。
// ファイル内に定義済みの Student 型を使ってください。
// 元の配列や生徒のオブジェクトは変更しないでください。
//
// 追加する関数も同じファイルから export します。
// passList(students: readonly Student[], border = 60): { yes: string[]; no: string[] }
// splitByPass で分け、合格と不合格のそれぞれで名前を入力順に並べます。
// 例 passList([{name:"空",grade:1,score:60},{name:"海",grade:2,score:90},{name:"山",grade:1,
//   score:90}]) → {yes:["空","海","山"],no:[]}
//
// 復習 問1、問5、問9、05章Q04問16、05章Q07問17

export type Student = { name: string; grade: number; score: number };

export function splitByPass() {}
