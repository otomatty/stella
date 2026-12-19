// 問19 22時〜翌5時前（22, 23, 0〜4時）は運賃を 2割増しにする（1円未満は四捨五入）。それ以外はそのまま
//     例: taxiFare(1000, 23) → 1200
// 引数と戻り値に型注釈を付けます。
// if-else 文で分けます。短い場合は三項演算子でも構いません。
//
// 追加する関数も同じファイルから export します。
// splitTaxi(fare: number, hour: number, people: number, coupon: number): number
// taxiFare の割増後にクーポンを引き、最低0円にします。乗車人数で割って1円単位で切り上げます。
// 人数が正の整数でなければ Error です。
// 例　splitTaxi(103,22,3,10) → 38
//
// 復習　問9、問10、問15、01章Q01問2、02章Q02問12

export function taxiFare() {}
