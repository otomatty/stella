// 問18 Promise.allSettled で、成功した値だけの配列を返す（元の順）
//     例: fulfilledValues([1 で成功, 失敗, 3 で成功]) → [1, 3] で解決する
// async と await を使わずに書いてください。
// 引数と戻り値に型注釈を付け、Promise の中身の型まで書いてください。
//
// 追加する関数も同じファイルから export します。
// successfulTotal(promises: Promise<number>[], accept: (n: number) => boolean): Promise<{ sum: number;
//   selected: number; failed: number }>
// fulfilledValues で成功した値を入力順に集め、判定に通った値の合計と件数に、失敗した Promise の数を添えます。
// 例 successfulTotal([Promise.resolve(0),Promise.reject(new Error("失敗")),Promise.resolve(-2),
//   Promise.resolve(5)],n=>n>=0) → {sum:5,selected:2,failed:1} で解決
// 関数は function で宣言します。この問全体で async と await は使いません。
//
// 復習 問14、問15、問17、07章Q06問18、07章Q07問9、07章Q08問3

export function fulfilledValues() {}
