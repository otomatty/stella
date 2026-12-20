// 問15 拡張子 "png"、"jpg"、"gif" は "画像"、"mp4"、"mov" は "動画"、"pdf"、"docx" は "文書"、
// それ以外は "その他"
//     例: fileKind("jpg") → "画像"
// 引数と戻り値に型注釈を付けます。
// switch 文で分けます。
// 同じ処理になる case は続けて並べます。
// どの case にも当てはまらない値は default で扱います。
//
// 追加する関数も同じファイルから export します。
// classify(file: string): "画像" | "動画" | "文書" | "その他"
// 前後の空白を除き、最後のドットより後を小文字に直して fileKind に渡します。
// ドットがないか、最後のドットが先頭なら「その他」です。
// 例 classify(" a.v2.JpG ") → "画像"
// fileKind は function で宣言し、引数を switch で2つ以上の case に分けてください。
//
// 復習 問4、問6、問12、01章Q05問16、04章Q01問10

export function fileKind() {}
