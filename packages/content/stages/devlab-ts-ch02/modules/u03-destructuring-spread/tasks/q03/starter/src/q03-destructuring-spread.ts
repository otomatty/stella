// 問題
// 商品を表す型 Product は定義済みです。次の3つの関数を書いてください。
// 引数と戻り値には型注釈を付けること。
//
// 1. updatePrice(product, price)
//    price だけを変えた、新しい Product を返す。スプレッド構文を使い、元の product は変えない
//
// 2. restock(product, amount)
//    stock を amount だけ増やした、新しい Product を返す。元の product は変えない
//
// 3. summary(product)
//    分割代入で name、price、stock を取り出し、"りんご: 150円（在庫 12）" の形の文字列を返す
//
// 追加する関数も同じファイルから export します。
// stockReport(product: Product, update: { price?: number; arrival?: number; sold?: number }): string
// updatePrice と restock に価格と入荷数を反映します。省略時は元の価格、入荷0、販売0。
// 販売数と入荷数は0以上の整数とし、入荷後の在庫を超えて売る場合は Error です。
// 入力を変えず、販売後の summary と売上（変更後の単価 × 販売数）を表示します。
// 例 stockReport(Object.freeze({id:1,name:"茶",price:80,stock:1}),{price:120,arrival:2,sold:3}) →
//   "茶: 120円（在庫 0） / 売上360円"
//
// 復習 問6、問15、問20、02章Q01問7、02章Q02問12

export type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
};

export function updatePrice() {}

export function restock() {}

export function summary() {}
