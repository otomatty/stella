// 問7 配列の先頭から値を取り出す
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. firstOf
//   引数: [first]（readonly string[]）
//   戻り値: string | undefined
//     要素がある → 最初の要素
//     空の配列 → undefined
//   条件: 引数の位置で分割代入する
//   例: firstOf(["a", "b"]) → "a"
//
// 2. firstName
//   引数: [first]（readonly string[]）※ 先頭の要素がなければ "匿名"
//   戻り値: string
//     最初の名前の前後の空白を除いた文字列
//   条件:
//     - 引数の位置で分割代入し、省略時の値もそこに書く
//     - 空文字の指定はそのまま残す
//   例: firstName([" 空 ", "次"]) → "空"
//   例: firstName([]) → "匿名"
//
// 復習 問4、問5、02章Q04問3、05章Q03問1

export function firstOf() {}
