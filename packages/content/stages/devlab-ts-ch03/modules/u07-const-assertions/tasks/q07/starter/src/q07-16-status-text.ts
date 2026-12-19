// 問16 定数 STATUS_TEXT を { todo: "未着手", doing: "作業中", done: "完了" } として as const で宣言して
// export し、statusText(status: Status) を書く。
// 戻り値の型注釈は書かない（"未着手" | "作業中" | "完了" に推論される）
//     例: statusText("doing") → "作業中"
// 定義済みの Status 型を使う。
//
// 追加する関数も同じファイルから export します。
// taskLabels(rows: readonly { title: string; status: Status | null }[]): string[]
// 未分類（null）と、前後の空白を除いて題名が空の行を除きます。
// statusText を使って状態と題名を入力順に表示します。
// 例　taskLabels([{title:" 企画 ",status:"doing"},{title:"試験",status:"done"}]) → ["【作業中】企画",
//   "【完了】試験"]
//
// 復習　問7、問12、問15、03章Q02問17、03章Q03問11

export const STATUSES = ["todo", "doing", "done"] as const;

export type Status = (typeof STATUSES)[number];

// ここに STATUS_TEXT と関数 statusText を書く
