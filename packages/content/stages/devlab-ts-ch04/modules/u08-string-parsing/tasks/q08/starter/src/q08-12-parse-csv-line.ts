// 問12 カンマで区切られた欄を読み取り、数値を合計する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. parseCsvLine
//   引数: text（string）
//   戻り値: string[]
//     各欄の前後の空白を除き、入力順に並べた配列
//   条件: split で "," ごとに分ける。空になった欄も残す
//   例: parseCsvLine("a, b ,c") → ["a", "b", "c"]
//
// 2. csvTotal
//   引数: text（string）
//   戻り値: number
//     空欄か有限の数に変換できない欄がある → "2列目" の形の Error を投げる
//     すべて数値 → 数値の合計
//   条件:
//     - parseCsvLine で分け、先頭から確かめる
//     - エラー文面には最初に失敗した列の番号（1始まり）を入れる
//   例: csvTotal(" 1, 2.5, -1") → 2.5
//   例: csvTotal("1, ,x") → Error "2列目" を投げる
//
// 復習 問1、問2、問11、04章Q03問1、04章Q05問3

export function parseCsvLine() {}
