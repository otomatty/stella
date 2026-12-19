// 問20 price を税込（10%。1円未満は切り捨て）にした新しい Item を返す
//     例: withTax(150円のりんご) → price が 165 の新しい Item
// 引数と戻り値には型注釈を付けます。
// 定義済みの Item 型を使います。
// 元のオブジェクトを変えず、スプレッド構文で新しいオブジェクトを作ります。
//
// 追加する関数も同じファイルから export します。
// prepareOrder(item: Item, order: { quantity: number; price?: number }): { remaining: Item; total: number }
// 注文数は正の整数で在庫以内です。範囲外なら Error。注文時だけ単価を price で上書きでき、0も有効です。
// withTax で単価を税込にしてから個数を掛けます。
// 元商品は変更せず、残数だけ更新した税抜商品のコピーと総額を返してください。
// 例　prepareOrder({id:1,name:"紙",price:19,stock:2},{quantity:2}) → {remaining:{id:1,name:"紙",
//   price:19,stock:0},total:40}
// withTax は function で宣言し、スプレッド構文を使います。
//
// 復習　問4、問12、問15、01章Q04問2、02章Q01問9、02章Q02問20

export type Item = { id: number; name: string; price: number; stock: number };

export function withTax() {}
