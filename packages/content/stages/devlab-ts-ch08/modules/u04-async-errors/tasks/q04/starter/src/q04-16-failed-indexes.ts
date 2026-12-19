// 問16 tasks をすべて同時に呼び、失敗した task の位置（0 から数える）の配列を返す
//     例: failedIndexes([成功, 失敗, 成功, 失敗]) → [1, 3] で解決する
// async と await を使ってください。
// 失敗と成功の判定には Promise.allSettled を使ってください。
// Promise が返る前に投げられた例外も、その1件の失敗として扱います。
//
// 追加する関数も同じファイルから export します。
// async function retryFailed(tasks: readonly Task[]): Promise<number[]>
// failedIndexes で失敗した処理だけをまとめて同時にもう1度実行し、
// 2回とも失敗した位置を元の配列の0始まりで昇順に返します。
// failedIndexes は async function で宣言します。
//
// 復習　問10、問13、問15、08章Q01問18、08章Q02問19

export type Task = () => Promise<number>;

export function failedIndexes() {}
