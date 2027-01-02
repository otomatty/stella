// 問6 文字列を指定のかっこで囲む
// 次の関数を function で書く。必須の引数と戻り値に型注釈を付ける。
//
// bracket
//   引数: text（string）
//   引数: left（string）※ 左側の文字列。省略すると "["
//   引数: right（string）※ 右側の文字列。省略すると "]"
//   戻り値: string
//     text の前に left、後ろに right を付けた文字列
//   条件:
//     - 省略時の値は left = "[" のように引数に書き、型注釈は付けない
//     - 省略した側だけ既定値を使う。空文字はそのまま使う
//   例: bracket("a") → "[a]"
//   例: bracket("a", undefined, ")") → "[a)"
//
// 復習 問1、問4、05章Q01問10

export function bracket() {}
