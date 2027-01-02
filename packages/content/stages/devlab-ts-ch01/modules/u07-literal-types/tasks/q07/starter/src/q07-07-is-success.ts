// 問7 ステータスコードから次の操作を決める
// 関数を2つ書く。どちらも function で宣言し、export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. isSuccess
//   引数: code（200 | 404 | 500）※ ステータスコード
//   戻り値: boolean
//     code が200 → true
//     code が404か500 → false
//   条件: 引数の型はリテラル型を | でつなぐ
//   例: isSuccess(404) → false
//   例: isSuccess(200) → true
//
// 2. requestLabel
//   引数: code（200 | 404 | 500）※ ステータスコード
//   引数: retry（boolean）※ 再試行が許可されていれば true
//   戻り値: "表示" | "再試行" | "終了"
//     isSuccess が true → "表示"
//     code が500で retry が true → "再試行"
//     code が404か、code が500で retry が false → "終了"
//   例: requestLabel(500, true) → "再試行"
//   例: requestLabel(500, false) → "終了"
//
// 復習 問1、問4、01章Q06問9

export function isSuccess() {}
