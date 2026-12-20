// 問8 product の key のプロパティを返す。key の型は keyof Product、戻り値は string | number
//     例: productField(product, "price") → 150
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// sameField(a: Product, b: Product, key: keyof Product): boolean
// productField で両商品の値を取り出し、同じなら true を返します。
// 例 sameField({code:"y",price:50,stock:2},{code:"z",price:50,stock:4},"price") → true
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// productField（keyof）。関数は function で宣言します。
//
// 復習 問5、問7、07章Q01問4

export type Product = { code: string; price: number; stock: number };

export function productField() {}
