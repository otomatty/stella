// 問12 指定されたメッセージで処理を中断する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. fail
//   引数: message（string）
//   戻り値: never
//     呼ばれたら → message を文面にした Error を投げる
//   条件: throw new Error(...) の形で投げる
//   例: fail("だめ") → Error "だめ" を投げる
//
// 2. requiredString
//   引数: value（unknown）
//   戻り値: string
//     文字列以外 → "型" の Error を投げる
//     前後の空白を除くと空 → "空" の Error を投げる
//     それ以外 → 前後の空白を除いた文字列
//   条件: エラーを投げるときは fail を使う
//   例: requiredString(" abc ") → "abc"
//   例: requiredString(false) → Error "型" を投げる
//
// 復習 問4、問9、問11、04章Q05問1、04章Q06問1

export function fail() {}
