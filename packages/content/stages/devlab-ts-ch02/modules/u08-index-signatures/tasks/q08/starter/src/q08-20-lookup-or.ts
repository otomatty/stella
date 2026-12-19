// 問20 key の値を返す。なければ fallback
//     例: lookupOr({ ja: "こんにちは" }, "en", "?") → "?"
// 引数と戻り値には型注釈を付けます。
// キーが自由なオブジェクトの型は { [key: string]: string } の形で書きます。
// キーがない場合の値は ?? で補えます。
// 登録の有無は表そのものにキーがあるかで判断します。Object.hasOwn(表, キー) で調べられます。
//
// 追加する関数も同じファイルから export します。
// invoiceRows(prices: { [sku: string]: number }, names: { [sku: string]: string },
//   orders: readonly { sku: string; count?: number }[]): { rows: [string, number][]; total: number }
// 商品コードの単価を価格表から調べ、未登録なら Error にします。数量は省略時だけ1。
// 注文に配送先や社内メモなどの項目がある場合も、商品コードと数量だけを使います。
// 呼び出し元の注文の型を広げず、必要な項目だけを引数の型に書いてください。
// 行ごとの表示名を lookupOr で検索し、登録がなければコードを使います。
// 入力順に [表示名, 小計] を並べて総額とまとめます。0円と空文字の登録も有効です。
// 例　invoiceRows({a:100,b:0},{a:"米"},[{sku:"a",count:2},{sku:"b"},{sku:"a"}]) → {rows:[["米",200],
//   ["b",0],["米",100]],total:300}
//
// 復習　問12、問16、問17、02章Q01問9、02章Q02問6、02章Q04問1、02章Q06問17、02章Q07問18

export function lookupOr() {}
