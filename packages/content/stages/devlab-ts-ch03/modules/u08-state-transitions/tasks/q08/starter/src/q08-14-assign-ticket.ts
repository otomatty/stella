// 問14 チケットに担当者を割り当てる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Ticket 型は定義済み（status でチケットの状態を見分ける）。
//
// 1. assignTicket
//   引数: ticket（Ticket）
//   引数: assignee（string）
//   戻り値: Ticket
//     status が "open" か "assigned" → 題名を保ち、status を "assigned"、担当者を assignee にする
//     status が "closed" → 引数の ticket をそのまま（同じオブジェクト）返す
//   条件: ticket は変更せず、割り当てた結果は新しいオブジェクトで返す
//   例:
//     ticket: { status: "open", title: "バグ" }
//     assignee: "山田"
//     結果: { status: "assigned", title: "バグ", assignee: "山田" }
//
// 2. assignOpen
//   引数: tickets（readonly Ticket[]）
//   引数: name（string）※ 担当者名
//   戻り値: Ticket[]
//     name の前後の空白を除くと空 → Error を投げる（メッセージは自由）
//     それ以外 → 割り当て後の全チケットを入力順に並べた配列
//   条件:
//     - tickets が空でも名前を確かめる
//     - status が "open" のものだけ、空白を除いた名前で assignTicket を使う
//     - 元の配列は変更しない
//   例: assignOpen([], " ") → Error を投げる
//   例:
//     tickets: [{ status: "open", title: "A" }, { status: "assigned", title: "B", assignee: "山" }]
//     name: " 海 "
//     結果: [
//       { status: "assigned", title: "A", assignee: "海" },
//       { status: "assigned", title: "B", assignee: "山" },
//     ]
//
// 復習 問3、問10、問12、03章Q03問4、03章Q04問5

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export function assignTicket() {}
