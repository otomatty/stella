// 問16 距離と走行時間から時速を求める
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// speedKmh
//   引数: meters（number）※ 距離（メートル）
//   引数: seconds（number）※ 走行時間（秒）
//   戻り値: number | undefined
//     どちらかが有限でない → undefined
//     距離が負か、時間が0以下 → undefined
//     それ以外 → 時速（km/h）を小数第1位までに四捨五入した値
//   補足: 1kmは1000m、1時間は3600秒
//   例: speedKmh(100, 11) → 32.7
//   例: speedKmh(100, 0) → undefined
//
// 復習 問12、問13、問15、01章Q03問12

export function speedKmh() {}
