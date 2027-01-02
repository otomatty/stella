// 問11 配列の最初の文字列を選んで整える
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. firstText
//   引数: values（readonly unknown[]）
//   戻り値: string | undefined
//     文字列がある → 最初の文字列（空文字も含む）
//     文字列がない → undefined
//   条件: typeof で要素の型を確かめる
//   例: firstText([0, false, "", "a"]) → ""
//
// 2. textOrDefault
//   引数: values（readonly unknown[]）
//   引数: fallback（string）※ 代わりに返す値
//   戻り値: string
//     文字列がない、または前後の空白を除くと空 → fallback
//     それ以外 → 前後の空白を除いた最初の文字列
//   条件: firstText で選び、2個目以降の文字列には進まない
//   例: textOrDefault([1, " ", "次"], "なし") → "なし"
//
// 復習 問1、問9、問10、04章Q03問13

export function firstText() {}
