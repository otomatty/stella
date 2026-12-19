// 問17 型 TaskStatus（"todo"、"doing"、"done"）を定義して export し、isFinished(status: TaskStatus) を書く。done なら true
//     例: isFinished("done") → true
// 引数と戻り値に型注釈を付ける。
// type と | を使い、リテラル型のユニオンを定義する。

export type TaskStatus = "todo" | "doing" | "done";

export function isFinished(status: TaskStatus): boolean {
  return status === "done";
}

export function completion(tasks: readonly (TaskStatus | "cancelled")[]): number | "未登録" {
  const active = tasks.filter((t) => t !== "cancelled");
  if (active.length === 0) {
    return "未登録";
  }
  const done = active.filter((status) => isFinished(status)).length;
  return Math.round((done / active.length) * 100);
}
