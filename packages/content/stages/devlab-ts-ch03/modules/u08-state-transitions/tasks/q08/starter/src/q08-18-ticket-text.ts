// 問18 チケットを表示用の文字列にし、自分が扱う一覧を作る
// 定数を1つ、関数を2つ書く。すべて export し、関数の引数と戻り値に型注釈を付ける。
// Ticket 型は定義済み（status でチケットの状態を見分ける）。
//
// 1. 定数 TICKET_LABELS
//   値: { open: "未対応", assigned: "担当", closed: "完了" }
//   条件: as const を付ける
//
// 2. ticketText
//   引数: ticket（Ticket）
//   戻り値: string
//     status が "open" → "[未対応] バグ" の形
//     status が "assigned" → "[担当: 山田] バグ" の形
//     status が "closed" → "[完了: 修正済み] バグ" の形
//     バグの位置に題名、山田の位置に担当者、修正済みの位置に解決内容を入れる
//   条件: 表示名は TICKET_LABELS から取り出す
//   例: ticketText({ status: "open", title: "バグ" }) → "[未対応] バグ"
//
// 3. myWork
//   引数: rows（readonly (Ticket & { id: number | string })[]）
//   引数: me（string）※ 自分の名前
//   戻り値: string[]
//     選んだチケットの ticketText を入力順に並べた配列。対象がなければ []
//   条件:
//     - 未対応か、自分が担当するチケットを選ぶ
//     - 選んだチケットの ID を文字列にそろえ、重複は最初の1件だけ残す
//   例:
//     rows: [
//       { id: 1, status: "assigned", title: "A", assignee: "山" },
//       { id: "1", status: "open", title: "B" },
//       { id: 1, status: "open", title: "C" },
//     ]
//     me: "海"
//     結果: ["[未対応] B"]
//
// 復習 問5、問14、問17、03章Q01問18、03章Q02問20、03章Q06問11、03章Q07問16

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export function ticketText() {}
