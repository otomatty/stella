// 問18 product の keys に並べたプロパティを "code=A1, price=150" の形にする
//     例: productText(product, ["code", "price"]) → "code=A1, price=150"
// 引数と戻り値に型注釈を付けます。
// keys の要素の型に keyof Product を使います。
//
// 追加する関数も同じファイルから export します。
// catalog(products: readonly Product[], keys: readonly (keyof Product)[], minStock: number): string[]
// 在庫の下限以上の商品を価格の昇順に並べ、productText で表示します。同額なら入力順。元の配列は変更しません。
// 例　catalog(Object.freeze([{code:"x",price:100,stock:0},{code:"z",price:50,stock:4},{code:"y",
//   price:50,stock:2}]),["stock","code"],0) → ["stock=4, code=z","stock=2, code=y","stock=0, code=x"]
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// productText（keyof）。関数は function で宣言します。
//
// 復習　問13、問15、問16、05章Q07問4、07章Q01問12

export type Product = { code: string; price: number; stock: number };

export function productText() {}
