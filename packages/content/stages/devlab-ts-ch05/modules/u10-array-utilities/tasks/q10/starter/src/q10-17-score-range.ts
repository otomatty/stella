// 問17 [最低点, 最高点] を返す。空の配列なら Error を投げる
//     例: scoreRange(students) → [60, 95]
// 引数と戻り値には型注釈を付けてください。
// ファイル内に定義済みの Student 型を使ってください。
// 元の配列や生徒のオブジェクトは変更しないでください。
//
// 追加する関数も同じファイルから export します。
// rangeByGrade(grade: number, ...groups: (readonly Student[])[]): [number, number] | undefined
// 複数の組から指定学年だけを集め、scoreRange で範囲を調べます。該当者なしなら例外を投げず undefined とします。
// 例　rangeByGrade(1,[{name:"空",grade:1,score:60},{name:"海",grade:2,score:90}],[{name:"山",grade:1,
//   score:90}]) → [60,90]
//
// 復習　問3、問4、問8、05章Q03問19、05章Q05問18

export type Student = { name: string; grade: number; score: number };

export function scoreRange() {}
