// 問7 URL から重複のないホスト名の一覧を作る
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. hostOf
//   引数: text（string）
//   戻り値: string
//     URL として読める → ホスト名（hostname）
//     読めない → ""
//   条件: new URL(text) を try-catch で囲む
//   例: hostOf("https://EXAMPLE.COM/path") → "example.com"
//
// 2. hostList
//   引数: inputs（readonly string[]）※ URL の候補
//   戻り値: string[]
//     空でないホスト名の配列。1つもなければ []
//   条件:
//     - hostOf で取り出し、空文字なら次に進む
//     - 重複する名前は初めて現れたものだけ残し、その順に並べる
//   例: hostList(["https://EXAMPLE.COM/a", "bad", "https://example.com/b"]) → ["example.com"]
//
// 復習 問5、問6、01章Q05問9、04章Q03問19

export function hostOf() {}
