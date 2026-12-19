// 問19 tasks をすべて一度に呼び、Promise.all で待って、結果の配列を返す
//     例: runAtOnce([a を返す task, b を返す task]) → ["a", "b"] で解決する
// async と await を使ってください。
// 戻り値の型は Promise<…> と明記してください。
//
// 追加する関数も同じファイルから export します。
// async function parallelResults(tasks: readonly (() => Promise<string>)[]): Promise<{ values: string[];
// failed: number[] }>
// すべての処理を runAtOnce で同時に開始し、失敗を個別に記録して続けます。
// values は成功した文字列だけを入力順で、failed は失敗した0始まりの位置を昇順で返します。
// 空文字も成功として数えます。
// runAtOnce は async function で宣言してください。
//
// 復習　問13、問16、問18、08章Q01問18

export function runAtOnce() {}
