// 問16 `${API}/todos/${id}` を method "DELETE" で呼び、res.ok を返す（2つ目の引数は { method: "DELETE" } だけ）
//     例: deleteTodo(3) → true で解決する
// fetch と async・await を使ってください。
//
// 追加する関数も同じファイルから export します。
// async function deleteUnique(ids: readonly number[]): Promise<{ deleted: number[]; failed: number[] }>
// 同じ ID を初回だけ残してから deleteTodo を同時に実行します。HTTP 失敗と通信エラーは failed に、
// 成功は deleted に分けます。どちらも初出順です。
// deleteTodo は async function で宣言してください。
//
// 復習　問2、問10、問14、08章Q01問17、08章Q02問19

export const API = "https://api.example.com";

export function deleteTodo() {}
