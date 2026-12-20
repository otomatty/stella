// 問19 interface Discount（apply(price: number): number）と、
// class PercentOff(rate)（rate パーセント引き。
// 1円未満は切り捨て）、class AmountOff(amount)（amount 円引き。
// 0 より小さくしない）、関数 applyDiscounts(price,
// discounts: readonly Discount[]): number（前から順に当てはめる）を書く
//     例: applyDiscounts(1000, [new PercentOff(10), new AmountOff(100)]) → 800
// 型は interface で宣言し、クラスには implements Discount を付けてください。
// 引数と戻り値には型注釈を付けてください。
// ここに Discount、PercentOff、AmountOff、applyDiscounts を書く
//
// 追加する関数も同じファイルから export します。
// receipt(prices: readonly number[], ...discounts: Discount[]): { total: number; saved: number;
//   lines: number[] }
// 品物ごとに applyDiscounts で指定順の割引を適用し、支払額の合計、値引額の合計、
// 割引後の各価格を元の順に返します。
// 例 receipt([101,9],new AmountOff(10),new PercentOff(10)) → {total:81,saved:29,lines:[81,0]}
//
// 復習 問2、問5、問14、05章Q05問18、06章Q01問17、06章Q02問15
