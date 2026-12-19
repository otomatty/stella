// 問15 Record<string, number> を [キー, 値] の配列にする
//     例: toPairs({ a: 1, b: 2 }) → [["a", 1], ["b", 2]]
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// topPairs(record: Record<string, number>, n: number): [string, number][]
// toPairs で得た組を値の降順に並べ、上位 n 組だけを返します。同点なら元の組の順です。n は0以上の整数です。
// 例　topPairs(Object.freeze({a:2,b:1,c:2}),2) → [["a",2],["c",2]]
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// toPairs（Record）。関数は function で宣言します。
//
// 復習　問9、問10、問14、07章Q02問15、07章Q03問10

export function toPairs() {}
