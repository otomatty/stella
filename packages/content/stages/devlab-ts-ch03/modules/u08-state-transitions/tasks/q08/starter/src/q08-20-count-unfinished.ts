// 問20 自分の担当を完了にし、残りの件数を数える
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Ticket 型は定義済み（status でチケットの状態を見分ける）。
//
// 1. countUnfinished
//   引数: tickets（readonly Ticket[]）
//   戻り値: number
//     status が "open" または "assigned" のチケットの数。配列が空なら 0
//   例: countUnfinished([]) → 0
//
// 2. finishMine
//   引数: rows（readonly Ticket[]）
//   引数: me（string）※ 自分の名前
//   引数: resolution（string）※ 解決内容
//   戻り値: 次のどちらか
//     { ok: true; tickets: Ticket[]; left: number }
//     { ok: false; error: "空欄" | "担当なし" }
//     resolution の前後の空白を除くと空 → { ok: false, error: "空欄" }
//     自分が担当するチケットがない → { ok: false, error: "担当なし" }
//     それ以外 → 成功。tickets は更新後の一覧、left は残りの件数
//   条件:
//     - 上から順に確かめる
//     - 自分が担当する全件を "closed" にし、題名と空白を除いた解決内容を入れる
//     - 完了にしたチケットに assignee は残さない
//     - 元の一覧とチケットは変更せず、入力順のまま返す
//     - 更新後の残りの件数は countUnfinished で求める
//   例:
//     rows: [{ status: "assigned", title: "a", assignee: "山" }]
//     me: "山"
//     resolution: " 済 "
//     結果: { ok: true, tickets: [{ status: "closed", title: "a", resolution: "済" }], left: 0 }
//
// 復習 問14、問15、問17、問19、03章Q04問16、03章Q05問12、03章Q07問19

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export function countUnfinished() {}
