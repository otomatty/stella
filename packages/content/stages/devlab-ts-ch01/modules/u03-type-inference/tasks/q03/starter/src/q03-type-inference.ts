// 問題
// BMI（体格指数）を扱う関数を2つ書く。どちらも export する。
// 引数に型注釈を付け、戻り値には付けない。
//
// 1. calcBmi
//   引数: heightCm（number）※ 身長（cm）
//   引数: weightKg（number）※ 体重（kg）
//   戻り値: 型注釈は書かない。number に推論される
//     小数第1位までに四捨五入した BMI
//   条件:
//     - 身長は cm から m に直して計算する
//     - 関数の中の変数にも型注釈は書かない
//   補足: BMI = 体重(kg) ÷ (身長(m) × 身長(m))
//   例: calcBmi(170, 65) → 22.5
//   例: calcBmi(200, 99.96) → 25
//
// 2. bmiReport
//   引数: heightCm（number）※ 身長（cm）
//   引数: weightKg（number）※ 体重（kg）
//   戻り値: 型注釈は書かない。string に推論される
//     BMI と判定を "BMI 22.5（普通体重）" の形で返す
//     BMI が18.5未満 → 判定は "低体重"
//     BMI が18.5以上25未満 → 判定は "普通体重"
//     BMI が25以上 → 判定は "肥満"
//   条件:
//     - calcBmi の丸めた結果で判定する
//     - BMI は小数第1位まで表示する。整数でも末尾に .0 を付ける
//     - 関数の中の変数にも型注釈は書かない
//   補足: toFixed(1) で小数第1位までの文字列にできる
//   例: bmiReport(170, 65) → "BMI 22.5（普通体重）"
//   例: bmiReport(200, 99.96) → "BMI 25.0（肥満）"
//   例: bmiReport(200, 73.6) → "BMI 18.4（低体重）"
//
// 復習 問8、問9、問19、01章Q01問4、01章Q02問16

export function calcBmi() {}

export function bmiReport() {}
