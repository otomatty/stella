// 問11 文字列が空か調べる
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. isEmpty
//   引数: text（string）
//   戻り値: boolean
//     文字が1つもない → true
//     文字が1つ以上ある（空白も数える） → false
//   補足: 判定式の結果は return の1行で返せる
//   例: isEmpty("") → true
//   例: isEmpty(" ") → false
//
// 2. hasBothNames
//   引数: first（string）※ 名
//   引数: last（string）※ 姓
//   戻り値: boolean
//     姓と名の両方に、前後の空白を除いても文字がある → true
//     それ以外 → false
//   条件: 前後の空白を除いた姓と名を、それぞれ isEmpty で調べる
//   例: hasBothNames(" 花 ", "子") → true
//   例: hasBothNames(" ", "子") → false
//
// 復習 問6、問7、問8、01章Q05問9

export function isEmpty() {}
