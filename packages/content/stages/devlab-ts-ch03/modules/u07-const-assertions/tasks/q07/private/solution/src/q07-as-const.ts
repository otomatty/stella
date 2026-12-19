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

export const STATUSES = ["todo", "doing", "done"] as const;
export type Status = (typeof STATUSES)[number];

export function nextStatus(status: Status): Status {
  const index = STATUSES.indexOf(status);
  return STATUSES[index + 1] ?? status;
}

export const STATUS_LABELS = {
  todo: "未着手",
  doing: "作業中",
  done: "完了",
} as const;

// 戻り値は "未着手" | "作業中" | "完了" に推論される。as const がないと string になる
export function labelOf(status: Status) {
  return STATUS_LABELS[status];
}

export function advance(rows: readonly ({ id: number } & { status: Status; locked?: boolean })[]): {
  labels: string[];
  newlyDone: number[];
} {
  const labels: string[] = [];
  const newlyDone: number[] = [];
  for (const { id, status, locked } of rows) {
    const next = locked === true ? status : nextStatus(status);
    labels.push(`#${id} ${labelOf(next)}`);
    if (status !== "done" && next === "done") {
      newlyDone.push(id);
    }
  }
  return { labels, newlyDone };
}
