// 問15 ファイル名の拡張子からファイルの種類を判定する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. fileKind
//   引数: extension（string）※ 拡張子
//   戻り値: "画像" | "動画" | "文書" | "その他"
//     "png"、"jpg"、"gif" → "画像"
//     "mp4"、"mov" → "動画"
//     "pdf"、"docx" → "文書"
//     それ以外 → "その他"
//   条件:
//     - function で宣言し、extension を switch の2つ以上の case で分ける
//     - 同じ処理になる case は続けて並べる
//     - どの case にも当てはまらない値は default で扱う
//   例: fileKind("jpg") → "画像"
//
// 2. classify
//   引数: file（string）※ ファイル名
//   戻り値: "画像" | "動画" | "文書" | "その他"
//     ドットがないか、最後のドットが先頭 → "その他"
//     それ以外 → fileKind で判定した種類
//   条件:
//     - ファイル名の前後の空白を除く
//     - 最後のドットの後ろを小文字にして fileKind に渡す
//   例: classify(" a.v2.JpG ") → "画像"
//   例: classify(".pdf") → "その他"
//
// 復習 問4、問6、問12、01章Q05問16、04章Q01問10

export function fileKind() {}
