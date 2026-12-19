// 問7 成功するまで、全部で attempts 回まで task を呼ぶ。attempts 回とも失敗したら、最後の失敗を投げる
//     例: retry(2回失敗する task, 3) → 3回目の値で解決する
// async と await を使ってください。
// 失敗は try・catch で受け止めてください。
// attempts は1以上の整数に限ります。違う場合は task を呼ばず Error を投げます。
// retry は async function で宣言します。
//
// 復習　問5、問6、08章Q02問15

export type Task = () => Promise<number>;

export function retry() {}
