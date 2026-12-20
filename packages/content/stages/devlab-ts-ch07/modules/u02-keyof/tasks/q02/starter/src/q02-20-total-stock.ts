// 問20 Product の配列の、key（"price" か "stock"）のプロパティの合計を返す
//     例: totalStock(products, "stock") → 8
// 引数と戻り値に型注釈を付けます。
// 型 NumericKey = "price" | "stock" も export してください。
//
// 追加する関数も同じファイルから export します。
// stockReport(products: readonly Product[], key: NumericKey, fields: readonly (keyof Product)[],
//   labels: Record<keyof Product, string>, accept: (product: Product) => boolean): { total: number;
//   rows: string[] }
// 選んだ商品について totalStock で key の合計を求め、同じキーの降順で一覧を作ります。同値なら元の順です。
// 各行は fields の順に「見出し=値」を「, 」でつなぎます。元の配列は変更しません。
//
// 復習 問15、問18、問19、05章Q10問16、07章Q01問19

export type Product = { code: string; price: number; stock: number };

export function totalStock() {}
