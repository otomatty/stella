// 問19 運転や車のレンタルができるか調べる
// 関数を2つ書く。どちらも function で宣言し、export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. canDrive
//   引数: age（number）※ 年齢
//   引数: hasLicense（boolean）※ 免許を持っていれば true
//   戻り値: boolean
//     18歳以上で、免許を持っている → true
//     それ以外 → false
//   例: canDrive(20, true) → true
//   例: canDrive(17, true) → false
//
// 2. canRent
//   引数: age（number）※ 年齢。0以上の整数
//   引数: hasLicense（boolean）※ 免許を持っていれば true
//   引数: years（number）※ 運転の経験年数。0以上の整数
//   引数: accompanied（boolean）※ 同乗者がいれば true
//   戻り値: boolean
//     canDrive の結果が true で、運転経験が2年以上か同乗者がいる → true
//     それ以外 → false
//   例: canRent(18, true, 0, true) → true
//   例: canRent(18, true, 1, false) → false
//
// 復習 問3、問13、問16、01章Q01問15

export function canDrive() {}
