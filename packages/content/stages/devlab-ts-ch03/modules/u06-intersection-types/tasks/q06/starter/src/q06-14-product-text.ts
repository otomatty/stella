// 問14 型 Product を Named & Priced & Identified として定義して export し、
// productText(product: Product) を書く。「#1 りんご 150円」
//     例: productText({ id: 1, name: "りんご", price: 150 }) → "#1 りんご 150円"
// 引数と戻り値に型注釈を付ける。
// type を使って、& でつないだ型に名前を付ける。
//
// 追加する関数も同じファイルから export します。
// saleLabel(product: Product, option: { coupon?: number }): string
// 値引きがあれば0円を下限として反映し、productText で表示します。元は変えません。
// 例 saleLabel(Object.freeze({id:1,name:"本",price:100}),{coupon:150}) → "#1 本 0円"
//
// 復習 問3、問5、問8、02章Q02問12、03章Q01問11

export type Named = { name: string };

export type Priced = { price: number };

export type Identified = { id: number };

// ここに型 Product と関数 productText を書く
