// 問19 深夜料金を計算し、クーポンを引いて割り勘する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. taxiFare
//   引数: fare（number）※ 運賃（円）
//   引数: hour（number）※ 時刻の「時」
//   戻り値: number
//     22時〜翌5時前（22、23、0〜4時） → 運賃を2割増しにした額
//     それ以外 → fare
//   条件:
//     - if-else か三項演算子で場合を分ける
//     - 割増後は1円未満を四捨五入する
//   例: taxiFare(103, 22) → 124
//
// 2. splitTaxi
//   引数: fare（number）※ 運賃（円）
//   引数: hour（number）※ 時刻の「時」
//   引数: people（number）※ 乗車人数
//   引数: coupon（number）※ クーポンの値引額（円）
//   戻り値: number
//     people が正の整数でない → Error を投げる（メッセージは自由）
//     それ以外 → 1人分の額を1円単位に切り上げた値
//   条件: taxiFare の結果から coupon を引き、最低0円にしてから人数で割る
//   例: splitTaxi(103, 22, 3, 10) → 38
//   例: splitTaxi(500, 8, 0, 0) → Error を投げる
//
// 復習 問9、問10、問15、01章Q01問2、02章Q02問12

export function taxiFare() {}
