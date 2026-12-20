// 問18 tasks（Promise を返す関数の配列）を前から1つずつ呼び、前の task が終わってから次を呼ぶ。結果の配列を返す
//     例: runInOrder([a を返す task, b を返す task]) → ["a", "b"] で解決する
// async と await を使ってください。
// 戻り値の型は Promise<…> と明記してください。
//
// 追加する関数も同じファイルから export します。
// async function recorded(tasks: readonly (() => Promise<string>)[], log: string[]): Promise<string[]>
// runInOrder に渡す各処理に、開始時に「開始 i」、成功時だけ「成功 i」、
// 終わるときに必ず「終了 i」を記録する処理を加えます。i は0始まりです。失敗は引き継ぎ、残りは実行しません。
// runInOrder は async function で宣言してください。
//
// 復習 問13、問16、問17、08章Q01問20

export function runInOrder() {}
