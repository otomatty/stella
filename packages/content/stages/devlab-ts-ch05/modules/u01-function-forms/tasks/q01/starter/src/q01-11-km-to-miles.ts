// 問11 往復の距離をマイルで求める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. kmToMiles
//   引数: km（number）※ キロメートルで表した距離
//   戻り値: number
//     km ÷ 1.609 を小数第2位までに四捨五入した値
//   条件: 関数式を const に代入する
//   例: kmToMiles(10) → 6.22
//   例: kmToMiles(0) → 0
//
// 2. roundTripMiles
//   引数: outKm（number）※ 往路の距離（km）
//   引数: backKm（number）※ 復路の距離（km）
//   戻り値: number
//     往路と復路のマイル数の合計を小数第2位までに四捨五入した値
//   条件:
//     - 関数式を const に代入する
//     - 往路と復路はそれぞれ kmToMiles で変換してから足す
//   例: roundTripMiles(1, 1) → 1.24
//   例: roundTripMiles(10, 0) → 6.22
//
// 復習 問4、問8、01章Q04問19

export const kmToMiles = function () {};
