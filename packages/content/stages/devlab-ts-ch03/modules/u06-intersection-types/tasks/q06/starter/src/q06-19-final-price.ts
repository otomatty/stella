// 問19 型 Discounted を Priced & { discount: number } として定義して export し、
// finalPrice(x: Discounted) を書く。price - discount を返す。0 より小さくはしない
//     例: finalPrice({ price: 1000, discount: 200 }) → 800
// 引数と戻り値に型注釈を付ける。
// type を使って、& でつないだ型に名前を付ける。
//
// 追加する関数も同じファイルから export します。
// discountTotal(items: readonly (Discounted & { count: number })[]): { ok: true;
//   value: number } | { ok: false; error: string }
// finalPrice の単価に個数を掛けた合計で成功します。
// 個数が正の整数でなければ、最初の該当行（1始まり）を「2行目」の形で失敗として返します。
// 例　discountTotal([{price:20,discount:2,count:3},{price:10,discount:30,count:2}]) → {ok:true,value:54}
//
// 復習　問11、問12、問14、03章Q04問16、03章Q05問15

export type Priced = { price: number };

// ここに型 Discounted と関数 finalPrice を書く
