// 問題
// Promise.all で100件の取得を一度に始めると、相手のサーバーに負担をかけたり、制限に引っかかったりします。
// 同時に実行する数を limit 個までにして、すべての要素を処理する関数 mapWithLimit を書いてください。
//
// mapWithLimit(items, limit, fn)
// - items のそれぞれについて fn(要素) を呼び、結果の配列を items の順で返す
// - 実行中（呼んだがまだ終わっていない）の fn が、同時に limit 個を超えないようにする
// - 1つ終わったら、すぐに次の要素の fn を始める（limit 個ずつ区切って、全部終わるのを待ってから次、ではない）
// - fn が1つでも失敗したら、その失敗をそのまま投げる
// - limit が1未満なら Error を投げる
// 型変数を使い、items と fn の戻り値の型に合わせて戻り値の型が変わるようにする
//
// ヒント: limit 個の「作業者」を用意し、それぞれが「まだ始めていない次の要素」を取っては fn を待つ、をくり返す
//
// limit は1以上の整数に限ります。
//
// 追加する関数も同じファイルから export します。
// async function mapRetried<T, R>(items: readonly T[], limit: number,
// fn: (item: T) => Promise<R>): Promise<{ values: R[]; failed: number[] }>
// mapWithLimit の実行枠の中で各処理を失敗時に1度だけ再試行します。最後まで失敗した位置を0始まりで、
// 成功した値とともにそれぞれ入力順で返します。再試行も同時実行数に含めます。
//
// 復習 08章Q01問17、08章Q02問19、08章Q04問7、08章Q04問16、08章Q05問20

export function mapWithLimit() {}
