// 問16 入力欄から点数を読み取る
// 引数と戻り値の any を具体的な型に直し、処理の誤りも直す。
// function で宣言する。
//
// parseScore
//   引数: raw（string）※ 入力欄の文字列
//   戻り値: number
//     空の文字列 → Error を投げる
//     有限の数に変換できない（"80点" や "Infinity"） → Error を投げる
//     変換した数が0未満か100を超える → Error を投げる
//     それ以外 → 変換した数（小数は丸めない）
//   条件:
//     - 前後の空白を除いて扱う
//     - Error のメッセージは自由
//   例: parseScore(" 80.5 ") → 80.5
//   例: parseScore("100") → 100
//
// 復習 問7、問8、問10、01章Q04問12、01章Q06問18

export function parseScore(raw: any): any {
  return Number.parseInt(raw, 10);
}
