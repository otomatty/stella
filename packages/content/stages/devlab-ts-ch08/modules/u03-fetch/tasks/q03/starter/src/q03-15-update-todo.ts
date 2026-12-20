// 問15 `${API}/todos/${id}` に { done } を JSON で送り（method は "PATCH"）、res.ok を返す
//     例: updateTodo(3, true) → true で解決する
// fetch と async・await を使ってください。
//
// 追加する関数も同じファイルから export します。
// async function updateMany(ids: readonly number[], done: boolean): Promise<number[]>
// updateTodo を順に呼び、HTTP の失敗でも通信エラーでも残りに進みます。失敗した ID だけを入力順で返します。
// updateTodo は async function で宣言してください。
//
// 復習 問5、問13、問14、08章Q01問10、08章Q02問15

export const API = "https://api.example.com";

export function updateTodo() {}
