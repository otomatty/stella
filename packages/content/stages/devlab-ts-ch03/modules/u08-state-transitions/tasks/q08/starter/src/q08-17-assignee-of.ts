// 問17 チケットの担当者を取り出し、担当別の件数を集計する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Ticket 型は定義済み（status でチケットの状態を見分ける）。
//
// 1. assigneeOf
//   引数: ticket（Ticket）
//   戻り値: string | undefined
//     status が "assigned" → assignee
//     それ以外 → undefined
//   例: assigneeOf({ status: "assigned", title: "バグ", assignee: "山田" }) → "山田"
//
// 2. workload
//   引数: tickets（readonly Ticket[]）※ 担当者名は漢字とひらがな
//   戻り値: { waiting: number; byPerson: { [name: string]: number } }
//     waiting → 未対応（"open"）の件数。なければ 0
//     byPerson → 担当者名ごとの件数。担当者が見つからなければ {}
//   条件:
//     - 担当者名は assigneeOf で取り出す
//     - 完了済み（"closed"）のチケットはどちらの集計からも除く
//   例: workload([]) → { waiting: 0, byPerson: {} }
//   例:
//     tickets: [
//       { status: "open", title: "a" },
//       { status: "assigned", title: "b", assignee: "海" },
//       { status: "assigned", title: "c", assignee: "海" },
//     ]
//     結果: { waiting: 1, byPerson: { 海: 2 } }
//
// 復習 問14、問15、問16、03章Q03問12、03章Q05問11

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export function assigneeOf() {}
