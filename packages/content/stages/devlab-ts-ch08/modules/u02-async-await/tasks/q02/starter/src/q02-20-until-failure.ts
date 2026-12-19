// 問20 tasks を前から順番に呼び、失敗したらそこで止めて、それまでに成功した結果の配列を返す（失敗は投げない）
//     例: untilFailure([a, 失敗する task, c]) → ["a"] で解決し、c は呼ばない
// async と await を使ってください。
// 戻り値の型は Promise<…> と明記してください。
// 失敗は try・catch で受け止めてください。
//
// 追加する関数も同じファイルから export します。
// async function batchUntilFailure(groups: readonly (readonly (() => Promise<string>)[])[],
// done: (index: number) => void): Promise<{ values: string[]; stoppedAt: number | undefined }>
// グループは前から1つずつ、同じグループ内の処理はすべて同時に実行します。
// 1件でも失敗したらそのグループ全員の終了を待ち、次には進みません。
// 成功したグループの値だけを入力順に平らに並べ、停止したグループの位置を0始まりで返します。
// 各グループ終了時には空の組や失敗時も done を1度だけ呼びます。
// untilFailure は async function で宣言してください。
//
// 復習　問16、問17、問18、07章Q08問6、08章Q01問20

export function untilFailure() {}
