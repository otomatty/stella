// 問12 price の合計を返す。Product と Service が混ざった配列も渡せる。引数は readonly { price: number }[]
//     例: totalPrice([りんご, 相談]) → 3150
// 引数と戻り値には型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// paidSummary(items: readonly { price: number }[]): [number, number]
// 価格が正のものだけについて、[件数, 税抜合計] を返します。合計には totalPrice を使います。
// 例　paidSummary([{price:0},{price:19},{price:12}]) → [2,31]
//
// 復習　問4、問7、問8、02章Q04問1、02章Q05問6、02章Q06問1

export type Product = { name: string; price: number; stock: number };

export type Service = { name: string; price: number; hours: number };

export function totalPrice() {}
