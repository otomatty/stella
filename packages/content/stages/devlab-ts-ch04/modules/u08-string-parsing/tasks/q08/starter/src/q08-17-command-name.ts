// 問17 コマンド名を読み取り、種類ごとに数える
// 関数を3つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. commandName
//   引数: text（string）
//   戻り値: string
//     前後の空白を除くと空 → "コマンドがありません" の Error を投げる
//     それ以外 → 最初の単語を小文字にした文字列
//   条件: 前後の空白を除き、空白の区切りで split する
//   例: commandName("  ADD 1 2") → "add"
//
// 2. commandKind
//   引数: line（string）
//   戻り値: "計算" | "照会" | "不明"
//     "add"、"sub"、"mul"、"div" → "計算"
//     "help" か "status" → "照会"
//     コマンド名がそれ以外 → "不明"
//     空行 → "コマンドがありません" の Error を投げる
//   条件: commandName で名前を取り出し、失敗したらその Error を伝える
//   例: commandKind("Status") → "照会"
//
// 3. countCommands
//   引数: lines（readonly string[]）
//   戻り値: { calc: number; query: number; invalid: number }
//     calc → "計算" の件数
//     query → "照会" の件数
//     invalid → "不明" または空行の件数
//   条件:
//     - commandKind で各行を分類する
//     - 空行で例外が出ても次の行へ進む
//     - 入力が空ならすべて 0 にする
//   例: countCommands([" HELP ", " ", "ADD 1 2", "?"]) → { calc: 1, query: 1, invalid: 2 }
//
// 復習 問3、問15、問16、04章Q02問4、04章Q05問13

export function commandName() {}
