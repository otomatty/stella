// 問18 キーの番号を名前に変え、終了キーの手前まで読み取る
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. keyName
//   引数: code（number）※ キーの番号
//   戻り値: string
//     13 → "Enter"
//     27 → "Escape"
//     32 → "Space"
//     それ以外 → "Other"
//   条件:
//     - function で宣言する
//     - 引数を switch で2つ以上の case に分ける
//     - どの case にも当てはまらない値は default で扱う
//   例: keyName(13) → "Enter"
//
// 2. readKeys
//   引数: codes（readonly number[]）※ キーの番号の配列
//   戻り値: string[]
//     "Enter" と "Space" を出た順に並べた配列。1件もなければ []
//   条件:
//     - keyName で各番号を名前に変換する
//     - "Escape" が出たら、そのキー以降は含めない
//     - "Other" は除き、同じキーが繰り返し出たらすべて残す
//   例: readKeys([13, 1, 32, 27, 13]) → ["Enter", "Space"]
//   例: readKeys([0, 13, 13]) → ["Enter", "Enter"]
//
// 復習 問4、問8、問17、03章Q08問4、04章Q01問7

export function keyName() {}
