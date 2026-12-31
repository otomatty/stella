// 問10 createdAt を「2026-12-01」の形にする
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `createdDate`
//
// `createdAt` の日付を文字列で返します。
//
// **条件**
//
// - `createdDate` は `function` で宣言する
// - 引数と戻り値に型注釈を付ける
// - 引数の型は `Identified & Timestamped` と書く
// - `toISOString` で日時を文字列にし、先頭の10文字を取り出す
//
// **例**
//
// ```ts
// createdDate({ id: 1, createdAt: new Date("2026-12-01T09:00:00Z") })
// → "2026-12-01"
// ```
//
// ## 2. `createdOn`
//
// 指定された日付と同じ日に作られたレコードの `id` を、入力順に返します。
//
// ```ts
// createdOn(items: readonly (Identified & Timestamped)[], day: string): number[]
// ```
//
// - 日付は UTC の `YYYY-MM-DD` 形式です。
//
// **条件**
//
// - レコードの日付は `createdDate` で取り出す
//
// **例**
//
// ```ts
// createdOn(
//   [
//     { id: 1, createdAt: new Date("2026-01-02T00:00:00+09:00") },
//     { id: 2, createdAt: new Date("2026-01-02T00:00:00Z") },
//   ],
//   "2026-01-01",
// )
// → [1]
// ```
//
// 復習 問4、問8、03章Q03問20

export type Timestamped = { createdAt: Date };

export type Identified = { id: number };

export function createdDate() {}
