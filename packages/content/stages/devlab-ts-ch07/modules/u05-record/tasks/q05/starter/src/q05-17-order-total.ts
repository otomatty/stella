// 問17 価格表 Record<Category, number> と、注文 Partial<Record<Category, number>>（カテゴリごとの個数。
// ないカテゴリは 0 個）から合計金額を返す
//     例: orderTotal({ food: 300, drink: 150, other: 500 }, { food: 2 }) → 600
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// combined(prices: Record<Category, number>, ...orders: Partial<Record<Category,
//   number>>[]): { counts: Record<Category, number>; total: number }
// 注文を合算し、未注文のカテゴリも0として残します。合算した個数表と orderTotal を使った合計を返します。
// 例 combined({food:10,drink:5,other:0},{food:2},{food:1,other:3},{drink:2}) → {counts:{food:3,
//   drink:2,other:3},total:40}
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// orderTotal（Record・Partial）。関数は function で宣言します。
//
// 復習 問5、問11、問16、07章Q02問20、07章Q03問11

export type Category = "food" | "drink" | "other";

export function orderTotal() {}
