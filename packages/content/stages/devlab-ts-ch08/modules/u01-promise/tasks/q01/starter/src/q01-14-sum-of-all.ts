// 問14 Promise.all と then で、すべての値の合計を返す。空なら 0
//     例: sumOfAll([Promise.resolve(1), Promise.resolve(2)]) → 3 で解決する
// async と await を使わずに書いてください。
// 引数と戻り値に型注釈を付け、Promise の中身の型まで書いてください。
//
// 追加する関数も同じファイルから export します。
// sumOr(promises: Promise<number>[], fallback: number): Promise<number>
// 失敗した要素だけを fallback に置き換え、sumOfAll で合計します。
// 例　sumOr([Promise.resolve(1),Promise.reject(new Error("x")),Promise.resolve(0)],5) → 6 で解決
// 関数は function で宣言します。この問全体で async と await は使いません。
//
// 復習　問5、問10、問13、05章Q07問10、07章Q07問9

export function sumOfAll() {}
