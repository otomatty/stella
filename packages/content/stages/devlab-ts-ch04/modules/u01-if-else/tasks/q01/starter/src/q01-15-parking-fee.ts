// 問15 駐車料金を返す。30分以下なら無料。
// 30分を超えたら、停めた時間全体について30分ごとに 200円（30分に満たない分も 200円）
//     例: parkingFee(61) → 600
// 引数と戻り値に型注釈を付けます。
// if-else 文で分けます。短い場合は三項演算子でも構いません。
//
// 追加する関数も同じファイルから export します。
// parkingTotal(minutes: number, options: { freeMinutes?: number; cap?: number }): number
// 無料券の分を利用時間から引いて parkingFee で計算し、上限があれば適用します。
// すべて0以上の整数で、無料券の省略は0分、上限0円も有効です。
// 例　parkingTotal(61,{freeMinutes:30}) → 400
//
// 復習　問8、問9、問13、01章Q04問3、02章Q02問12

export function parkingFee() {}
