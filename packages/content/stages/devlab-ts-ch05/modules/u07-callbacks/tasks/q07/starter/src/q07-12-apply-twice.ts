// 問12 x に fn を2回当てはめる（fn(fn(x))）
//     例: applyTwice((n) => n + 3, 1) → 7
// 引数と戻り値には型注釈を付けてください。
// applyTwice の引数は fn: (n: number) => number, x: number です。
//
// 追加する関数も同じファイルから export します。
// twiceEach(items: readonly number[], fn: (n: number) => number): number[]
// 各要素に applyTwice を使った結果を入力順に並べます。元の配列は変えません。
// 例 twiceEach([2,-1],n=>n*2) → [8,-4]
//
// 復習 問1、問9、問10、05章Q01問2、05章Q02問5

export function applyTwice() {}
