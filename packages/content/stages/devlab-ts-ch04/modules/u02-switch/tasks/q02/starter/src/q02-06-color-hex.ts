// 問6 色名を色コードに変え、選択中の色に印を付ける
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. colorHex
//   引数: color（"red" | "green" | "blue"）※ 色名
//   戻り値: string
//     "red" → "#ff0000"
//     "green" → "#00ff00"
//     "blue" → "#0000ff"
//   条件:
//     - function で宣言する
//     - 引数を switch で2つ以上の case に分ける
//   例: colorHex("blue") → "#0000ff"
//
// 2. colorBadge
//   引数: color（"red" | "green" | "blue"）※ 色名
//   引数: selected（boolean）※ 選択中なら true
//   戻り値: string
//     選択中 → 色コードの先頭に "✓" を付けた文字列
//     選択していない → 色コードだけ
//   条件: colorHex で取得した色コードを大文字にする
//   例: colorBadge("red", true) → "✓#FF0000"
//   例: colorBadge("blue", false) → "#0000FF"
//
// 復習 問4、問5、01章Q07問19

export function colorHex() {}
