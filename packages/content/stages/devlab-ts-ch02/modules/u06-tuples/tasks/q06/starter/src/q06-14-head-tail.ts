// 問14 空の項目を除いて先頭と残りに分ける
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. headTail
//   引数: items（readonly string[]）
//   戻り値: [string | undefined, string[]]
//     要素がある → [最初の要素, 2番目以降の配列]。1件なら残りは []
//     配列が空 → [undefined, []]
//   条件:
//     - 空の文字列も要素としてそのまま扱う
//     - 元の配列を変えない
//   例: headTail(["a", "b", "c"]) → ["a", ["b", "c"]]
//   例: headTail(["", "b"]) → ["", ["b"]]
//   （図は Web の問題ページにあります）
//
// 2. nextTask
//   引数: tasks（readonly string[]）※ 作業の一覧
//   戻り値: [string | undefined, string[]]
//     作業が残る → [最初の作業, 残りの作業の配列]
//     作業が残らない → [undefined, []]
//   条件:
//     - 各項目の前後の空白を除き、空になった項目を外す
//     - 残った項目を入力順のまま headTail で分ける
//     - 元の配列を変えない
//   例: nextTask([" ", " 読む ", "書く", ""]) → ["読む", ["書く"]]
//   例: nextTask(["   "]) → [undefined, []]
//
// 復習 問1、問3、問4、02章Q04問3、02章Q05問3

export function headTail() {}
