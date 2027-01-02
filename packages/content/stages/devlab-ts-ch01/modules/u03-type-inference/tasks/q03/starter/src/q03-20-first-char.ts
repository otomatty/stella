// 問20 頭文字を取り出し、点数と合否を表示する
// 関数を2つ書く。どちらも export する。
// 引数に型注釈を付け、戻り値には付けない。
//
// 1. firstChar
//   引数: text（string）※ 空の文字列でもよい
//   戻り値: 型注釈は書かない。string | undefined に推論される
//     text が空の文字列 → undefined
//     それ以外 → text の最初の1文字
//   条件:
//     - text[0] で取り出す
//     - 関数の中の変数にも型注釈は書かない
//   例: firstChar("abc") → "a"
//   例: firstChar("") → undefined
//
// 2. passBadge
//   引数: name（string）※ 名前
//   引数: score（number）※ 点数
//   戻り値: 型注釈は書かない。string | undefined に推論される
//     firstChar の結果が undefined → undefined
//     点数が0〜100の範囲外 → undefined
//     それ以外 → 頭文字、点数、判定を "S（60点・合格）" の形で返す
//   条件:
//     - 名前を firstChar に渡し、結果を const で受け取る
//     - 表示する頭文字は大文字にする
//     - 60点以上は "合格"、60点未満は "不合格"
//     - 関数の中の変数や定数にも型注釈は書かない
//   例: passBadge("sora", 60) → "S（60点・合格）"
//   例: passBadge("test", 101) → undefined
//   例: passBadge("A", 59) → "A（59点・不合格）"
//
// 復習 問11、問12、問16、問19、01章Q01問3、01章Q02問10

export function firstChar() {}
