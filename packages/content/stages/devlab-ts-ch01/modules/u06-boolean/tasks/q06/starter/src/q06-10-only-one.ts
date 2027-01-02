// 問10 片方だけが条件を満たすか調べる
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. onlyOne
//   引数: a（boolean）
//   引数: b（boolean）
//   戻り値: boolean
//     片方だけ true → true
//     両方とも true か、両方とも false → false
//   補足: 判定式の結果は return の1行で返せる
//   例: onlyOne(true, true) → false
//   例: onlyOne(true, false) → true
//   （図は Web の問題ページにあります）
//
// 2. hasSingleContact
//   引数: mail（string）※ メールアドレス
//   引数: phone（string）※ 電話番号
//   戻り値: boolean
//     メールと電話のうち、前後の空白を除いても文字があるのが片方だけ → true
//     それ以外 → false
//   条件: 片方だけに文字があるかの判定に onlyOne を使う
//   例: hasSingleContact("a@b", " ") → true
//   例: hasSingleContact("a@b", "03") → false
//
// 復習 問8、問9、01章Q05問9

export function onlyOne() {}
