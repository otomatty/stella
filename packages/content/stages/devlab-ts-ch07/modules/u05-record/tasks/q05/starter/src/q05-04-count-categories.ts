// 問4 カテゴリの配列から、それぞれの数を Record<Category, number> で返す（出てこないカテゴリは 0）
//     例: countCategories(["food", "food", "drink"]) → { food: 2, drink: 1, other: 0 }
// 引数と戻り値に型注釈を付けます。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// countCategories（Record）。関数は function で宣言します。
//
// 復習　問2、問3、07章Q02問7

export type Category = "food" | "drink" | "other";

export function countCategories() {}
