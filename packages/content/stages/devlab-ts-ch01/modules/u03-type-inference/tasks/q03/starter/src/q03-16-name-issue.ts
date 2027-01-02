// 問16 文字列が空か長すぎるかを調べる
// 次の関数を書く。引数に型注釈を付け、戻り値には付けない。
//
// nameIssue
//   引数: text（string）
//   引数: max（number）※ 文字数の上限。0以上
//   戻り値: 型注釈は書かない。"未入力" | "長すぎ" | undefined に推論される
//     text が空の文字列 → "未入力"（max が0でも同じ）
//     文字数が max を超える → "長すぎ"
//     空でなく、文字数が max 以下 → undefined
//   条件: 関数の中の変数にも型注釈は書かない
//   例: nameIssue("", 0) → "未入力"
//   例: nameIssue("abc", 3) → undefined
//   例: nameIssue("abc", 2) → "長すぎ"
//
// 復習 問12、問15、01章Q02問13

export function nameIssue() {}
