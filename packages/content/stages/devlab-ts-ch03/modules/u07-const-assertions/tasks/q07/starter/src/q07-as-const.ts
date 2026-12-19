// 問題
// タスクのステータスを扱います。
//
// 1. STATUSES に as const を付けてください。
//    すると、その下の Status 型が "todo" | "doing" | "done" になる
//    （Status 型の書き方は07章で扱う。ここは書き換えない）
//
// 2. nextStatus(status) を書いてください
//    STATUSES の並びで1つ先のステータスを返す。最後の "done" は "done" のまま
//    STATUSES と indexOf を使い、"todo" などの文字列を関数の中に直接書かないこと
//
// 3. 定数 STATUS_LABELS を、as const を付けて宣言し export してください
//    todo は "未着手"、doing は "作業中"、done は "完了"
//
// 4. labelOf(status) を書いてください。STATUS_LABELS からステータスの表示名を返す
//    戻り値には型注釈を書かない（as const のおかげで、どんな型に推論されるかを確かめること）
//
// 追加する関数も同じファイルから export します。
// advance(rows: readonly ({ id: number } & { status: Status; locked?: boolean })[]): { labels: string[];
//   newlyDone: number[] }
// ロックされた行だけはそのまま、それ以外は nextStatus で1段階進めます。
// labelOf を使って全行を「#番号 表示名」に変換し、今回初めて完了した id だけを別に並べます。
// 元の配列は変えません。
// 例　advance([{id:1,status:"todo"},{id:2,status:"doing"},{id:3,status:"done"}]) →
//   {labels:["#1 作業中","#2 完了","#3 完了"],newlyDone:[2]}
//
// 復習　問11、問16、問20、03章Q02問17、03章Q04問16、03章Q05問12、03章Q06問15

export const STATUSES = ["todo", "doing", "done"];
export type Status = (typeof STATUSES)[number];

export function nextStatus() {}

// ここに STATUS_LABELS を宣言する

export function labelOf() {}
