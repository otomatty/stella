// 問16 `${API}/todos/${id}` を method "DELETE" で呼び、res.ok を返す（2つ目の引数は { method: "DELETE" } だけ）
//     例: deleteTodo(3) → true で解決する
// fetch と async・await を使ってください。

export const API = "https://api.example.com";

export async function deleteTodo(id: number): Promise<boolean> {
  const res = await fetch(`${API}/todos/${id}`, { method: "DELETE" });
  return res.ok;
}

export async function deleteUnique(
  ids: readonly number[],
): Promise<{ deleted: number[]; failed: number[] }> {
  const keys = ids.filter((id, i) => ids.indexOf(id) === i);
  const results = await Promise.allSettled(keys.map((id) => deleteTodo(id)));
  const deleted: number[] = [];
  const failed: number[] = [];
  for (const [i, id] of keys.entries()) {
    const result = results[i];
    if (result?.status === "fulfilled" && result.value) {
      deleted.push(id);
    } else {
      failed.push(id);
    }
  }
  return { deleted, failed };
}
