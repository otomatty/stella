// 問10 作成日時から日付を取り出し、その日に作られた項目を探す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Timestamped 型と Identified 型は定義済み。
//
// 1. createdDate
//   引数: x（Identified & Timestamped） ※ 作成日時と番号を持つ項目
//   戻り値: string
//     createdAt の UTC の日付。"2026-12-01" の形
//   条件:
//     - function で宣言する
//     - 引数の型に Identified & Timestamped と書く
//     - toISOString の先頭10文字を使う
//   例: createdDate({ id: 1, createdAt: new Date("2026-12-01T09:00:00Z") }) → "2026-12-01"
//
// 2. createdOn
//   引数: items（readonly (Identified & Timestamped)[]）
//   引数: day（string） ※ 探す日付。UTC の YYYY-MM-DD
//   戻り値: number[]
//     作成日が day と同じ項目の id を入力順に並べた配列
//     該当する項目がなければ []
//   条件: 作成日は createdDate で取り出す
//   例:
//     items: [
//       { id: 1, createdAt: new Date("2026-01-02T00:00:00+09:00") },
//       { id: 2, createdAt: new Date("2026-01-02T00:00:00Z") },
//     ]
//     day: "2026-01-01"
//     結果: [1]
//
// 復習 問4、問8、03章Q03問20

export type Timestamped = { createdAt: Date };

export type Identified = { id: number };

export function createdDate() {}
