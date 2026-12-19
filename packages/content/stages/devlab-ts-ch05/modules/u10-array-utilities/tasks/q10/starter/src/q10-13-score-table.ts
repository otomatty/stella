// 問13 { 名前: 点数 } のオブジェクトを返す
//     例: scoreTable(students) → { 山田: 80, 佐藤: 95 }
// 引数と戻り値には型注釈を付けてください。
// ファイル内に定義済みの Student 型を使ってください。
// 元の配列や生徒のオブジェクトは変更しないでください。
// 同じ名前が複数あれば最後の点数を使います。
//
// 追加する関数も同じファイルから export します。
// mergeTables(...groups: (readonly Student[])[]): { [name: string]: number }
// 複数の組を順につなぎ、同名なら後の組を優先して scoreTable に渡します。元は変えません。
// 例　mergeTables(Object.freeze([{name:"空",grade:1,score:60},{name:"海",grade:2,score:90},{name:"山",
//   grade:1,score:90}]),[{name:"空",grade:1,score:0}]) → {空:0,海:90,山:90}
//
// 復習　問8、問9、問12、05章Q02問1、05章Q05問18

export type Student = { name: string; grade: number; score: number };

export function scoreTable() {}
