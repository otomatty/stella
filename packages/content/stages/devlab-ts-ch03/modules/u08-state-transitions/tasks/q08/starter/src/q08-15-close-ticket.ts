// 問15 チケットに解決内容を付けて完了にする
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Ticket 型は定義済み（status でチケットの状態を見分ける）。
//
// 1. closeTicket
//   引数: ticket（Ticket）
//   引数: resolution（string）※ 解決内容
//   戻り値: Ticket
//     status が "open" か "assigned" → "closed" にして題名と解決内容を入れる
//     status が "closed" → ticket をそのまま返す
//   条件: ticket は変更せず、完了にするときは新しいオブジェクトを返す
//   例:
//     ticket: { status: "open", title: "バグ" }
//     resolution: "修正済み"
//     結果: { status: "closed", title: "バグ", resolution: "修正済み" }
//
// 2. tryClose
//   引数: ticket（Ticket）
//   引数: resolution（string）※ 解決内容
//   戻り値: { ok: true; ticket: Ticket } | { ok: false; error: string }
//     status が "closed" → { ok: false, error: "完了済み" }
//     resolution の前後の空白を除くと空 → { ok: false, error: "内容なし" }
//     それ以外 → 成功。ticket に完了後のチケットを入れる
//   条件:
//     - 上から順に確かめる
//     - 成功時は前後の空白を除いた解決内容で closeTicket を使う
//   例:
//     ticket: { status: "assigned", title: "X", assignee: "海" }
//     resolution: " 修正 "
//     結果: { ok: true, ticket: { status: "closed", title: "X", resolution: "修正" } }
//
// 復習 問3、問11、問14、01章Q05問9、03章Q05問15

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export function closeTicket() {}
