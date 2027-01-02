// 問12 最初の1文字だけを大文字にする
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// capitalize
//   引数: text（string）
//   戻り値: string
//     空の文字列 → ""
//     それ以外 → 最初の1文字を大文字にした文字列
//   条件:
//     - 先頭の文字が数字ならそのまま残す
//     - 2文字目以降は元の大文字・小文字のまま残す
//     - 文字列の組み立てにはテンプレートリテラルを使う
//   補足: slice と toUpperCase が使える
//   例: capitalize("hello") → "Hello"
//   例: capitalize("1a") → "1a"
//
// 復習 問2、問3、01章Q02問10

export function capitalize() {}
