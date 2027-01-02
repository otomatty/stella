// 問13 短い区切り線を作る
// 引数と戻り値の any を具体的な型に直し、処理の誤りも直す。
// function で宣言する。
//
// divider
//   引数: text（string）※ 繰り返す文字列
//   引数: times（number）※ 繰り返す回数。整数
//   戻り値: string
//     空の文字列、または回数が1〜5の範囲外 → Error を投げる
//     それ以外 → 文字列を指定の回数だけ繰り返した結果
//   条件:
//     - text の前後の空白を除いてから扱う
//     - Error のメッセージは自由
//   例: divider(" ab ", 2) → "abab"
//   例: divider(" ", 1) → Error を投げる
//
// 復習 問3、問7、問10、01章Q05問9、01章Q06問18

export function divider(text: any, times: any): any {
  return text.repeats(times);
}
