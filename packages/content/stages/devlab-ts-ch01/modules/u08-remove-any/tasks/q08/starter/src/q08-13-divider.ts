// 問13 短い区切り線を作る
// 文字列の前後の空白を取り、整数 times 回繰り返します。空欄または回数が1〜5の範囲外なら Error です。
// 例　divider(" ab ",2) → "abab"
// any を具体的な型に直し、処理の誤りも修正してください。
// 関数は function で宣言し、引数と戻り値に型注釈を付けてください。
//
// 復習　問3、問7、問10、01章Q05問9、01章Q06問18

export function divider(text: any, times: any): any {
  return text.repeats(times);
}
