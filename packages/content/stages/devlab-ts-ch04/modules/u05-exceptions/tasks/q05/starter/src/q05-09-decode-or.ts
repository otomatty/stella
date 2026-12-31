// 問9 URL のパスに含まれる文字を読み戻す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. decodeOr
//   引数: text（string）
//   引数: fallback（string）※ 読み戻せないときの値
//   戻り値: string
//     読み戻せる → decodeURIComponent(text) の結果
//     例外が出る → fallback
//   条件: decodeURIComponent(text) を try-catch で囲む
//   例: decodeOr("%E3%81%82", "?") → "あ"
//
// 2. decodePath
//   引数: parts（readonly string[]）※ パスの各部分
//   戻り値: string
//     読み戻した部分を入力順に "/" でつないだ文字列。残る部分がなければ ""
//   条件:
//     - 元から空文字だった部分だけを除く
//     - decodeOr で読み戻し、失敗した部分には "?" を使う
//   例: decodePath(["a", "", "%", "b%20c"]) → "a/?/b c"
//
// 復習 問7、問8、01章Q05問9、04章Q03問9

export function decodeOr() {}
