// 問15 文字数とあと何文字書けるかを求める
// 関数を2つ書く。どちらも export する。
// 引数に型注釈を付け、戻り値には付けない。
//
// 1. charCount
//   引数: text（string）※ 空の文字列でもよい
//   戻り値: 型注釈は書かない。number に推論される
//     text が空の文字列 → 0
//     それ以外 → text の文字数
//   条件: 関数の中の変数にも型注釈は書かない
//   例: charCount("TypeScript") → 10
//   例: charCount("") → 0
//
// 2. room
//   引数: text（string）
//   引数: limit（number）※ 文字数の上限
//   戻り値: 型注釈は書かない。number | undefined に推論される
//     文字数が limit 未満 → あと何文字書けるか
//     文字数が limit と同じ → 0
//     文字数が limit を超える → undefined
//   条件:
//     - 文字数は charCount で求める
//     - 関数の中の変数にも型注釈は書かない
//   例: room("abc", 4) → 1
//   例: room("abc", 3) → 0
//   例: room("abc", 2) → undefined
//   （図は Web の問題ページにあります）
//
// 復習 問5、問12、01章Q02問13

export function charCount() {}
