// 問18 すべて成功なら true。空の配列も true
//     例: allOk([成功, 失敗]) → false
// 引数と戻り値に型注釈を付ける。
// 定義済みの Result 型を使う。
// ok で成功か失敗かを見分ける。

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function allOk(results: readonly Result[]): boolean {
  return results.every((result) => result.ok);
}

export function batchStatus(results: readonly Result[]): "空" | "完了" | "一部失敗" | "全件失敗" {
  if (results.length === 0) {
    return "空";
  }
  if (allOk(results)) {
    return "完了";
  }
  return results.some((r) => r.ok) ? "一部失敗" : "全件失敗";
}
