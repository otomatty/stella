// 問16 価格表 Record<Category, number> から、category の価格を返す
//     例: priceOf({ food: 300, drink: 150, other: 500 }, "drink") → 150
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// priceLines(prices: Record<Category, number>, orders: readonly { category: Category;
//   count: number }[]): { category: Category; subtotal: number }[]
// 注文の各行で priceOf を使って小計を計算します。注文数が0の行を除き、単価0の行は残します。
// 個数は0以上の整数です。
// 例 priceLines({food:10,drink:5,other:0},[{category:"food",count:2},{category:"drink",count:0},
//   {category:"other",count:1}]) → [{category:"food",subtotal:20},{category:"other",subtotal:0}]
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// priceOf（Record）。関数は function で宣言します。
//
// 復習 問5、問7、問11、07章Q01問19、07章Q02問20、07章Q04問12

export type Category = "food" | "drink" | "other";

export function priceOf() {}
