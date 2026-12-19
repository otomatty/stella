// 問20 tasks をすべて同時に呼び、{ values: 成功した値の配列,
// errors: 失敗の message の配列 } を返す（どちらも元の順。Error でなければ "不明なエラー"）
//     例: settleAll([1 で成功, Error("x") で失敗]) → { values: [1], errors: ["x"] } で解決する
// async と await を使ってください。
// 失敗の理由は instanceof Error で確かめてから message を読んでください。
// 失敗と成功の判定には Promise.allSettled を使ってください。
// Promise が返る前に投げられた例外も、その1件の失敗として扱います。
//
// 追加する関数も同じファイルから export します。
// async function settleWithRetry(tasks: readonly Task[], attempts: number,
// retryable: (reason: unknown) => boolean, finished: (index: number) => void): Promise<{
// values: number[]; errors: string[] }>
// 各処理を同時に始め、個別の失敗が再試行可能で回数が残る場合だけ同じ処理を再実行します。
// 最終結果は settleAll でまとめ、各処理が成功か失敗に決まった時点で1度だけ finished
// に0始まりの位置を伝えます。attempts が1以上の整数でなければ開始前に Error です。
// settleAll は async function で宣言します。
//
// 復習　問10、問18、問19、08章Q01問19、08章Q02問19、08章Q03問20

export type Task = () => Promise<number>;

export function settleAll() {}
