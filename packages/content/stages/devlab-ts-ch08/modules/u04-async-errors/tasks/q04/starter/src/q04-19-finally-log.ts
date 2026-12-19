// 問19 log に "開始" を足してから task を待つ。成功なら "成功"、失敗なら "失敗" を足し、
// どちらでも最後に "終了" を足す。結果は task と同じ（失敗はそのまま投げる）
//     例: finallyLog(失敗する task, log) → 失敗し、log は ["開始", "失敗", "終了"]
// async と await を使ってください。
// 失敗は catch で扱い、「終了」は finally で足してください。
//
// 追加する関数も同じファイルから export します。
// async function audit(tasks: readonly Task[], log: string[], cleanup: () => Promise<void>): Promise<number[]>
// finallyLog で順に実行し、失敗したら次に進みません。
// 全件成功、失敗、0件のいずれでも全体の最後に cleanup を1回だけ待ちます。成功した場合だけ結果の配列を返します。
// finallyLog は async function で宣言します。
//
// 復習　問9、問11、問15、08章Q01問12、08章Q02問18

export type Task = () => Promise<number>;

export function finallyLog() {}
