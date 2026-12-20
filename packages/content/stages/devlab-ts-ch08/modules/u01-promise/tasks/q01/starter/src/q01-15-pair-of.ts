// 問15 Promise.all で、2つの値を [文字列, 数値] のタプルにして返す
//     例: pairOf(Promise.resolve("a"), Promise.resolve(1)) → ["a", 1] で解決する
// async と await を使わずに書いてください。
// 引数と戻り値に型注釈を付け、Promise の中身の型まで書いてください。
//
// 追加する関数も同じファイルから export します。
// labelsFor(rows: readonly [Promise<string>, Promise<number>][]): Promise<string[]>
// 行ごとに pairOf で両方の値を取得し、「名前: 値」の配列を元の順で返します。
// どれか1つ失敗すれば同じ理由で全体も失敗します。
// 例 labelsFor([[Promise.resolve("A"),Promise.resolve(0)],[Promise.resolve("B"),Promise.resolve(3)]]) →
//   ["A: 0","B: 3"] で解決
// 関数は function で宣言します。この問全体で async と await は使いません。
//
// 復習 問6、問13、問14、07章Q06問6

export function pairOf() {}
