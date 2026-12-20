// 問9 「名前: 価格円」を返す。Product でも Service でも渡せる
//     例: priceLabel(りんご) → "りんご: 150円"
// 引数と戻り値には型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// taxLabel(data: { name: string; price: number }): string
// 入力は名前と価格だけを必須にします。無料なら「名前: 無料」、それ以外は消費税10%を足し、
// 1円未満を切り捨てた価格を priceLabel で表示します。
// 例 taxLabel({name:"本",price:105}) → "本: 115円"
//
// 復習 問7、問8、02章Q01問7、02章Q03問20

export type Product = { name: string; price: number; stock: number };

export type Service = { name: string; price: number; hours: number };

export function priceLabel() {}
