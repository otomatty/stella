// 問18 retry と同じだが、失敗したときに shouldRetry(error) が false なら、やり直さずにその失敗をすぐ投げる
//     例: retryIf(task, 3, (error) => error instanceof TypeError) → TypeError のときだけやり直す
// async と await を使ってください。
// 失敗は try・catch で受け止めてください。
// attempts は1以上の整数に限ります。違う場合は task を呼ばず Error を投げます。
//
// 追加する関数も同じファイルから export します。
// async function retryStatus(task: Task, attempts: number, transient: (error: unknown) => boolean,
// record: (message: string) => void): Promise<number>
// retryIf に渡す処理で、失敗のたびに理由を記録して同じ理由で失敗します。Error 以外は「不明なエラー」。
// transient が真で回数が残る場合だけ再試行します。
// retryIf は async function で宣言します。
//
// 復習　問3、問7、問17、08章Q01問11、08章Q02問15、08章Q03問5

export type Task = () => Promise<number>;

export function retryIf() {}
