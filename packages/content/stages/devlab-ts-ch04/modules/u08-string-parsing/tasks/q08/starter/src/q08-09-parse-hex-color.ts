// 問9 色の文字列を赤・緑・青の数値に変える
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// parseHexColor
//   引数: text（string）※ "#ff0000" のような色の文字列
//   戻り値: [number, number, number]
//     "#" の後ろに16進数6桁 → [赤, 緑, 青]
//     それ以外 → "色ではありません: <text>" の Error を投げる
//   条件:
//     - 16進数に使う英字は大文字・小文字のどちらも可
//     - slice で先頭の "#" の後ろから2桁ずつ取り出す
//     - Number.parseInt に基数 16 を渡して変換する
//     - <text> には元の text を入れる
//   例: parseHexColor("#00FEaB") → [0, 254, 171]
//   例: parseHexColor("#ABC") → Error "色ではありません: #ABC" を投げる
//
// 復習 問5、問6、02章Q06問10

export function parseHexColor() {}
