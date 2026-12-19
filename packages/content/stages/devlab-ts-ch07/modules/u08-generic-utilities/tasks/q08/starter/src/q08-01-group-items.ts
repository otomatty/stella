// 問1 keyFn(要素) が返す文字列ごとにまとめる。戻り値は Record<string, T[]>
//     例: groupItems(["ab", "c", "de"], (s) => String(s.length)) → { "2": ["ab", "de"], "1": ["c"] }
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly T[] にし、元の配列は変更しません。
// 文字列をキーにするときは __proto__ と constructor も通常の項目として扱います。
// Object.hasOwn、Object.defineProperty、Object.fromEntries が使えます。

export function groupItems() {}
