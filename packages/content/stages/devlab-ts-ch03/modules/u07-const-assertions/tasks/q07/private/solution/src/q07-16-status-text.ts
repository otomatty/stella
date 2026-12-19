// 問16 定数 STATUS_TEXT を { todo: "未着手", doing: "作業中", done: "完了" } として as const で宣言して export し、statusText(status: Status) を書く。戻り値の型注釈は書かない（"未着手" | "作業中" | "完了" に推論される）
//     例: statusText("doing") → "作業中"
// 定義済みの Status 型を使う。

export const STATUSES = ["todo", "doing", "done"] as const;

export type Status = (typeof STATUSES)[number];

export const STATUS_TEXT = { todo: "未着手", doing: "作業中", done: "完了" } as const;

export function statusText(status: Status) {
  return STATUS_TEXT[status];
}

export function taskLabels(rows: readonly { title: string; status: Status | null }[]): string[] {
  const result: string[] = [];
  for (const { title, status } of rows) {
    if (status !== null && title.trim() !== "") {
      result.push(`【${statusText(status)}】${title.trim()}`);
    }
  }
  return result;
}
