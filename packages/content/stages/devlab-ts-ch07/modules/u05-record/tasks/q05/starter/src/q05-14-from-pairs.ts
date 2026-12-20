// 問14 [キー, 値] の配列から Record<string, number> を作る（同じキーは後の方）
//     例: fromPairs([["a", 1], ["b", 2]]) → { a: 1, b: 2 }
// 引数と戻り値に型注釈を付けます。
// __proto__ も通常のキーと同様に扱います。Object.fromEntries を使えます。
//
// 追加する関数も同じファイルから export します。
// readColumns(pairs: readonly [string, number][], keys: readonly string[]): (number | null)[]
// fromPairs で辞書を作り、指定された順に値を読み出します。存在しないキーだけを null にしてください。
// 0や同じキーの再指定も残します。辞書自身のキーかは Object.hasOwn で確認できます。
// 例 readColumns([["b",2],["a",0],["b",3]],["a","x","b","a"]) → [0,null,3,0]
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// fromPairs（Record）。関数は function で宣言します。
//
// 復習 問10、問12、問13、07章Q02問13

export function fromPairs() {}
