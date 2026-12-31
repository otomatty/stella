// 問16 例外や HTTP ステータスからメッセージを作る
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. problemText
//   引数: value（unknown）
//   戻り値: string
//     Error の仲間 → message
//     文字列 → value をそのまま返す
//     200 → "OK"
//     201 → "Created"
//     404 → "Not Found"
//     500 → "Internal Server Error"
//     それ以外 → "エラー"
//   条件:
//     - function で宣言し、200、201、404、500 を switch の case に書く
//     - 当てはまらない値は default で処理する
//     - Error かどうかは instanceof Error で確かめる
//   例: problemText(404) → "Not Found"
//   例: problemText("404") → "404"
//
// 2. errorLines
//   引数: values（readonly unknown[]）
//   戻り値: string[]
//     元の行番号（1始まり）、": "、メッセージをつないだ行の配列
//     残る行がなければ []
//   条件:
//     - null と undefined を飛ばし、残りを problemText で変換する
//     - メッセージが空文字でも行を残し、入力順に並べる
//   例: errorLines([undefined, ""]) → ["2: "]
//   例: errorLines([null, new TypeError("型"), "入力", 42]) → ["2: 型", "3: 入力", "4: エラー"]
//
// 復習 問5、問7、問13、04章Q02問4、04章Q05問10

export function problemText() {}
