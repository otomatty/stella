// 問9 どちらかの条件を満たすか調べる
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. either
//   引数: a（boolean）
//   引数: b（boolean）
//   戻り値: boolean
//     1つでも true（両方とも true の場合を含む） → true
//     両方とも false → false
//   補足: 判定式の結果は return の1行で返せる
//   例: either(false, true) → true
//   例: either(false, false) → false
//
// 2. isClosed
//   引数: day（number）※ 曜日の番号。0が日曜、6が土曜
//   引数: holiday（boolean）※ 祝日なら true
//   引数: special（boolean）※ 特別営業なら true
//   戻り値: boolean
//     特別営業の日 → false
//     特別営業でなく、土曜・日曜・祝日のいずれか → true
//     それ以外 → false
//   条件: 週末か祝日かの判定に either を使う
//   例: isClosed(6, false, false) → true
//   例: isClosed(0, true, true) → false
//   （図は Web の問題ページにあります）
//
// 復習 問5、問7、01章Q02問16

export function either() {}
