// 問題
// 05-q10 では生徒（Student）の配列だけに使える groupBy などを書きました。
// これを型変数を使って、どんな配列にも使えるように書き直してください。any や unknown で逃げないこと。
// 引数の配列は readonly T[] にし、元の配列は変えないこと。
//
// 1. groupBy(items, keyFn): keyFn(要素) が返す文字列ごとにまとめる。戻り値は Record<string, T[]>
// 2. countBy(items, keyFn): keyFn(要素) が返す文字列ごとに数える。戻り値は Record<string, number>
// 3. partition(items, predicate): [true の配列, false の配列] を返す。戻り値は [T[], T[]]
// 4. uniqueBy(items, keyFn): keyFn(要素) が同じものは最初の1つだけ残す。keyFn は string か number を返す
// 5. sortBy(items, keyFn): keyFn(要素) が返す数値の小さい順に並べた新しい配列。同じなら元の順
// 6. chunk(items, size): size 個ずつに区切る。戻り値は T[][]。size が 1 未満なら Error を投げる
// 文字列をキーにするときは __proto__ と constructor も通常の項目として扱います。
// Object.hasOwn、Object.defineProperty、Object.fromEntries が使えます。
// size は1以上の整数に限ります。それ以外は Error です。
//
// 追加する関数も同じファイルから export します。
// preparePages<T>(items: readonly T[], key: (x: T) => string | number, valid: (x: T) => boolean,
//   group: (x: T) => string, rank: (x: T) => number, size: number): { pages: T[][]; rejected: T[];
//   groups: Record<string, T[]>; counts: Record<string, number> }
// uniqueBy でキーごとの先頭を残してから partition で判定します。
// 通らなかった項目は入力順で rejected に入れます。通った項目を sortBy で昇順にし、
// chunk で区切った pages、並べ替え後の groupBy と countBy を返します。
//
// 復習　問1、問5、問6、07章Q02問15、07章Q05問15、07章Q06問14、07章Q07問19

export function groupBy() {}

export function countBy() {}

export function partition() {}

export function uniqueBy() {}

export function sortBy() {}

export function chunk() {}
