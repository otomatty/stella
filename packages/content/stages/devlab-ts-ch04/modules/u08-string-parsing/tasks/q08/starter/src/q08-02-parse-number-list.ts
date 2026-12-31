// 問2 カンマで区切られた数値を配列にする
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// parseNumberList
//   引数: text（string）
//   戻り値: number[]
//     空の項目か有限の数に変換できない項目がある
//       → "数値ではありません: <その部分>" の Error を投げる
//     それ以外 → 変換した数値を入力順に並べた配列
//   条件:
//     - split で "," ごとに分け、各項目の前後の空白を除く
//     - 変換には Number、確認には Number.isFinite を使う
//     - エラー文面には最初に失敗した項目を、前後の空白を除いて入れる
//   例: parseNumberList("0,-1, 2.5") → [0, -1, 2.5]
//   例: parseNumberList("1,,2") → Error "数値ではありません: " を投げる
//
// 復習 問1、04章Q05問3

export function parseNumberList() {}
