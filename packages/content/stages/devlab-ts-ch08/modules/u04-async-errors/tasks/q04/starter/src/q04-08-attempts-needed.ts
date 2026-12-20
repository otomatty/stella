// 問8 成功するまで、全部で max 回まで task を呼び、成功までに呼んだ回数を返す。
// max 回とも失敗したら、最後の失敗を投げる
//     例: attemptsNeeded(2回失敗する task, 5) → 3 で解決する
// async と await を使ってください。
// 失敗は try・catch で受け止めてください。
// max は1以上の整数に限ります。違う場合は task を呼ばず Error を投げます。
//
// 追加する関数も同じファイルから export します。
// async function attemptLog(task: Task, max: number, log: number[]): Promise<number>
// attemptsNeeded に、呼び出す直前に今回の回数を1から記録する処理を渡します。
// 失敗しても記録を残し、既存のログは消しません。
// attemptsNeeded は async function で宣言します。
//
// 復習 問6、問7、08章Q01問10、08章Q02問15

export type Task = () => Promise<number>;

export function attemptsNeeded() {}
