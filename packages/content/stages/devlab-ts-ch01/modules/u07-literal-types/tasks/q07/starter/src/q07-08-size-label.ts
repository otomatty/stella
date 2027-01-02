// 問8 サイズと個数から注文の表示を作る
// 関数を2つ書く。どちらも function で宣言し、export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. sizeLabel
//   引数: size（"S" | "M" | "L"）
//   戻り値: "小" | "中" | "大"
//     size が "S" → "小"
//     size が "M" → "中"
//     size が "L" → "大"
//   条件: 引数と戻り値の型はリテラル型を | でつなぐ。string とは書かない
//   例: sizeLabel("M") → "中"
//
// 2. orderSize
//   引数: size（"S" | "M" | "L"）
//   引数: count（number）※ 個数。0以上の整数
//   戻り値: string
//     count が0 → "注文なし"
//     count が1以上 → "中 3個" の形
//   条件:
//     - サイズの表示には sizeLabel の結果を使う
//     - サイズと個数を半角スペースでつなぎ、末尾に "個" を付ける
//   例: orderSize("M", 3) → "中 3個"
//   例: orderSize("L", 0) → "注文なし"
//
// 復習 問5、問6、01章Q02問6

export function sizeLabel() {}
