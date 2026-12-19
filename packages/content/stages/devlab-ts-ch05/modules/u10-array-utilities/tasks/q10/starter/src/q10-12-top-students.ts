// 問12 点数の高い順に n 人を返す
//     例: topStudents(students, 1) → [佐藤]
// 引数と戻り値には型注釈を付けてください。
// ファイル内に定義済みの Student 型を使ってください。
// 元の配列や生徒のオブジェクトは変更しないでください。
// sort を使う場合は、配列をコピーしてから並べ替えてください。
//
// 追加する関数も同じファイルから export します。
// topGrade(students: readonly Student[], count: number, grade?: number): string[]
// 学年の指定があれば該当する人だけを選び、topStudents で上位 count 人の名前を求めます。0件を許します。
// 同点なら元の順です。
// 例　topGrade(Object.freeze([{name:"空",grade:1,score:60},{name:"海",grade:2,score:90},{name:"山",
//   grade:1,score:90}]),1) → ["海"]
//
// 復習　問4、問6、問7、05章Q03問19、05章Q07問15

export type Student = { name: string; grade: number; score: number };

export function topStudents() {}
