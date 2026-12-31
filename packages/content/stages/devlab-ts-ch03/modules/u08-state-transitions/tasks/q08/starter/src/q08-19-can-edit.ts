// 問19 編集できるチケットの題名を変える
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Ticket 型は定義済み（status でチケットの状態を見分ける）。
//
// 1. canEdit
//   引数: ticket（Ticket）
//   戻り値: boolean
//     status が "closed" → false
//     それ以外 → true
//   例: canEdit({ status: "open", title: "バグ" }) → true
//
// 2. renameTicket
//   引数: ticket（Ticket）
//   引数: title（string）※ 新しい題名
//   戻り値: { ok: true; value: Ticket } | { ok: false; error: string }
//     canEdit が false → { ok: false, error: "編集不可" }
//     title の前後の空白を除くと空 → { ok: false, error: "題名なし" }
//     それ以外 → 成功。value に題名だけ変えたコピーを入れる
//   条件: 上から順に確かめる
//   例:
//     ticket: { status: "assigned", title: "旧", assignee: "A" }
//     title: " 新 "
//     結果: { ok: true, value: { status: "assigned", title: "新", assignee: "A" } }
//
// 復習 問14、問15、問16、03章Q05問17、03章Q06問18

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export function canEdit() {}
