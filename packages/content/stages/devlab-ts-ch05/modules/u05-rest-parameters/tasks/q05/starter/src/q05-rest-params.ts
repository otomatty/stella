// 問題
// 残余引数を使う関数を5つ、function で書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. sumAll
//   引数: ...numbers（number[]）※ 個数は自由
//   戻り値: number
//     引数がある → すべての数値の合計
//     引数が1つもない → 0
//   例:
//     const numbers = [4, 5, 6];
//     sumAll(...numbers) → 15
//
// 2. maxOf
//   引数: first（number）
//   引数: ...rest（number[]）※ 残りの数値。個数は自由
//   戻り値: number
//     rest に値がある → first と rest の中で最も大きい数値
//     rest に値がない → first
//   例: maxOf(-1) → -1
//
// 3. joinPath
//   引数: ...parts（string[]）※ パスの部品。個数は自由
//   戻り値: string
//     部品が残る → 渡された順に "/" でつないだ文字列
//     引数が1つもないか、部品が残らない → ""
//   条件: 各部品の前後の "/" をすべて除き、空になった部品を飛ばす
//   例: joinPath("a/", "/b", "", "c") → "a/b/c"
//
// 4. tagged
//   引数: tag（string）※ タグ
//   引数: ...items（string[]）※ 項目。個数は自由
//   戻り値: string
//     項目がある → "[info] a, b, c" の形。項目は ", " でつなぐ
//     項目が1つもない → "[info]" の形
//   例: tagged("info", "a", "b", "c") → "[info] a, b, c"
//
// 5. fileStats
//   引数: root（string）※ パスの起点
//   引数: ...files（{ name: string; bytes: number }[]）※ ファイル名とバイト数。個数は自由
//   戻り値: string
//     有効なファイルがある → "[集計] 10 B, a/y" の形。合計サイズ、最大ファイルのパスの順
//     有効なファイルがない（ファイルが0件の場合も含む） → "[空]"
//   条件:
//     - 0バイト以上のファイルだけを使う
//     - サイズを ... で展開し、sumAll で合計、maxOf で最大値を求める
//     - 最大のファイルが複数あれば、最初の1件を選ぶ
//     - root と選んだファイル名は joinPath でつなぎ、表示には tagged を使う
//   例:
//     const files = [{ name: "x", bytes: 2 }, { name: "/y", bytes: 4 }, { name: "z", bytes: 4 }];
//     fileStats("/a/", ...files) → "[集計] 10 B, a/y"
//
// 復習 問1、問10、問18、05章Q01問10、05章Q02問13、05章Q03問14、05章Q04問8

export function sumAll() {}

export function maxOf() {}

export function joinPath() {}

export function tagged() {}
