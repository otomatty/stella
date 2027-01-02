// 問17 倍数を調べてボーナスの対象か決める
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. isMultipleOf3Or5
//   引数: n（number）※ 整数
//   戻り値: boolean
//     3か5の倍数（両方の倍数も含む） → true
//     それ以外 → false
//   補足: 判定式の結果は return の1行で返せる
//   例: isMultipleOf3Or5(10) → true
//   例: isMultipleOf3Or5(15) → true
//
// 2. earnsBonus
//   引数: day（number）※ 曜日の番号。0が日曜、6が土曜
//   引数: points（number）※ ポイント。整数
//   戻り値: boolean
//     土日で、ポイントが正の数かつ3か5の片方だけの倍数 → true
//     それ以外（0、負の数、両方の倍数を含む） → false
//   条件: isMultipleOf3Or5 の結果と、両方の倍数かの判定を組み合わせる
//   例: earnsBonus(0, 6) → true
//   例: earnsBonus(0, 15) → false
//
// 復習 問3、問5、問10、01章Q01問12、01章Q04問5

export function isMultipleOf3Or5() {}
