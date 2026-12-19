// 問10 keyFn(要素) をキーにした Record<string, T>（同じキーは後の方）
//     例: indexBy([{ code: "A" }], (x) => x.code) → { A: { code: "A" } }
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly T[] にし、元の配列は変更しません。
// 文字列をキーにするときは __proto__ と constructor も通常の項目として扱います。
// Object.hasOwn、Object.defineProperty、Object.fromEntries が使えます。
//
// 追加する関数も同じファイルから export します。
// inOrder<T>(items: readonly T[], key: (item: T) => string, order: readonly string[]): (T | undefined)[]
// indexBy で索引を作ってから、order の順に読み出します。見つからないキーの位置は undefined とします。
// 例　inOrder([{n:0},{n:1}],()=>"a",["constructor","a","a"]) → [undefined,{n:1},{n:1}]
//
// 復習　問2、問9、07章Q05問14、07章Q06問11、07章Q07問20

export function indexBy() {}
