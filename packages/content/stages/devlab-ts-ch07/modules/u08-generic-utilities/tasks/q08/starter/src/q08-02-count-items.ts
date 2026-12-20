// 問2 keyFn(要素) が返す文字列ごとの数。戻り値は Record<string, number>
//     例: countItems([1, 2, 3], (n) => (n % 2 === 0 ? "偶数" : "奇数")) → { 奇数: 2, 偶数: 1 }
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly T[] にし、元の配列は変更しません。
// 文字列をキーにするときは __proto__ と constructor も通常の項目として扱います。
// Object.hasOwn、Object.defineProperty、Object.fromEntries が使えます。
//
// 復習 問1、07章Q05問4、07章Q07問19

export function countItems() {}
