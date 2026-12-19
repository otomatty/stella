// 問13 値が min 以上のものだけを残した、新しい Record<string, number> を返す
//     例: filterRecord({ a: 1, b: 5 }, 3) → { b: 5 }
// 引数と戻り値に型注釈を付けます。
// __proto__ も通常のキーと同様に扱います。Object.fromEntries を使えます。
//
// 追加する関数も同じファイルから export します。
// sumAbove(tables: readonly Record<string, number>[], min: number): number
// 各表の filterRecord の結果に残ったすべての値を合計します。別の表の同じキーは別々に数えます。
// 例　sumAbove([{a:1,b:2},{a:3,b:1}],1) → 7
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// filterRecord（Record）。関数は function で宣言します。
//
// 復習　問10、問11、問12、05章Q07問4、07章Q02問18、07章Q03問10

export function filterRecord() {}
