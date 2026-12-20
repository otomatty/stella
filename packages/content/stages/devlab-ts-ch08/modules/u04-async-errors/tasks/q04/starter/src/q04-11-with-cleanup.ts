// 問11 task の結果を返す。成功しても失敗しても、最後に cleanup() を呼ぶ（finally）
//     例: withCleanup(task, cleanup) → task の結果。cleanup は必ず1回呼ばれる
// async と await を使ってください。
//
// 追加する関数も同じファイルから export します。
// async function finishAfter(task: Task, cleanup: () => Promise<void>): Promise<number>
// withCleanup の後始末を非同期にした関数です。
// 成功でも失敗でも task が終わってから必ず cleanup を1回呼び、完了を待ってから結果を伝えます。
// 後始末の失敗は優先します。
// withCleanup は async function で宣言します。
//
// 復習 問1、問3、問9、08章Q01問12、08章Q02問18

export type Task = () => Promise<number>;

export function withCleanup() {}
