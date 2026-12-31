// 問17 assigned なら担当者の名前、それ以外は undefined を返す
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `assigneeOf`
//
// | チケットの状態 | 返す値 |
// | --- | --- |
// | `"assigned"` | 担当者の名前（`assignee`） |
// | それ以外 | `undefined` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Ticket` 型を使う
// - `status` で状態を見分ける
//
// **例**
//
// ```ts
// assigneeOf({ status: "assigned", title: "バグ", assignee: "山田" })
// → "山田"
// ```
//
// ## 2. `workload`
//
// 未対応の件数と、担当者ごとの件数を返します。
//
// ```ts
// workload(tickets: readonly Ticket[]): {
//   waiting: number;
//   byPerson: { [name: string]: number };
// }
// ```
//
// | 返す値 | 数えるもの |
// | --- | --- |
// | `waiting` | 未対応（`"open"`）のチケット |
// | `byPerson` | `assigneeOf` で担当者が見つかるチケット。名前ごとに数える |
//
// - 完了したチケットはどちらにも数えません。
// - 担当者名は漢字とひらがなです。
//
// **例**
//
// ```ts
// workload([
//   { status: "open", title: "a" },
//   { status: "assigned", title: "b", assignee: "海" },
//   { status: "assigned", title: "c", assignee: "海" },
//   { status: "closed", title: "d", resolution: "済" },
// ])
// → { waiting: 1, byPerson: { 海: 2 } }
// ```
//
// 復習 問14、問15、問16、03章Q03問12、03章Q05問11

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export function assigneeOf() {}
