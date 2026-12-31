// 問16 完了したチケットを再開し、必要なら担当者を割り当てる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Ticket 型は定義済み（status でチケットの状態を見分ける）。
//
// 1. reopen
//   引数: ticket（Ticket）
//   戻り値: Ticket
//     status が "closed" → 題名を保った "open" のチケット
//     それ以外 → ticket をそのまま返す
//   条件: ticket は変更せず、再開するときは新しいオブジェクトを返す
//   例:
//     ticket: { status: "closed", title: "バグ", resolution: "修正" }
//     結果: { status: "open", title: "バグ" }
//
// 2. reassign
//   引数: ticket（Ticket）
//   引数: assignee（string | null）※ 新しい担当者名
//   戻り値: Ticket
//     assignee が null → 再開後のチケット。もともと完了以外ならそのまま
//     assignee が文字列 → 題名を保った "assigned" のチケット。担当者は assignee
//   条件:
//     - 完了済みなら reopen で再開する
//     - 古い resolution は残さない
//     - 入力は変更しない
//   例:
//     ticket: { status: "assigned", title: "X", assignee: "甲" }
//     assignee: null
//     結果: { status: "assigned", title: "X", assignee: "甲" }
//   例:
//     ticket: { status: "closed", title: "X", resolution: "済" }
//     assignee: "海"
//     結果: { status: "assigned", title: "X", assignee: "海" }
//   （図は Web の問題ページにあります）
//
// 復習 問3、問14、問15、03章Q03問11、03章Q04問5

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export function reopen() {}
