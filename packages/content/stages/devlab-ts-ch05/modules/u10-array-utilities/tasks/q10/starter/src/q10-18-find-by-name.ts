// 問18 名前で生徒を探す（find を使う）。いなければ undefined
//     例: findByName(students, "佐藤") → 佐藤
// 引数と戻り値には型注釈を付けてください。
// ファイル内に定義済みの Student 型を使ってください。
// 元の配列や生徒のオブジェクトは変更しないでください。
//
// 追加する関数も同じファイルから export します。
// scoreLabel(students: readonly Student[], name: string, border?: number): string
// 検索する名前の前後の空白を除いて findByName で最初の人を選びます。該当なしは「未登録」。
// 合格点の指定がある場合だけ合否を添えます。
// 例　scoreLabel(Object.freeze([{name:"空",grade:1,score:60},{name:"海",grade:2,score:90},{name:"山",
//   grade:1,score:90}])," 空 ",61) → "空：60点（不合格）"
//
// 復習　問3、問5、問16、05章Q01問17、05章Q03問16、05章Q07問7

export type Student = { name: string; grade: number; score: number };

export function findByName() {}
