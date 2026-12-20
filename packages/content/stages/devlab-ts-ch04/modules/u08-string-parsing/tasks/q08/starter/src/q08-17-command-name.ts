// 問17 前後の空白を取り除き、最初の単語を小文字にして返す。空なら "コマンドがありません" の Error
//     例: commandName("  ADD 1 2") → "add"
// 引数と戻り値に型注釈を付けます。
// 文字列を split で区切ります。
//
// 追加する関数も同じファイルから export します。
// commandKind(line: string): "計算" | "照会" | "不明"
// commandName が add、sub、mul、div なら計算、help と status なら照会、それ以外は不明です。
// 空行だけは commandName の Error を伝えます。
// 例 commandKind("  ADD 1 2") → "計算"
//
// 最後に追加する関数も同じファイルから export します。
// countCommands(lines: readonly string[]): { calc: number; query: number; invalid: number }
// commandKind で各行を分類し、計算、照会、それ以外の件数を集計します。
// 空行で例外が出た場合も「それ以外」に数え、次の行に進みます。
// 例 countCommands([" HELP "," ","ADD 1 2","?"]) → {calc:1,query:1,invalid:2}
//
// 復習 問3、問15、問16、04章Q02問4、04章Q05問13

export function commandName() {}
