// 問11 名前からイニシャルを作る
// 引数と戻り値の any を具体的な型に直し、処理の誤りも直す。
// function で宣言する。
//
// initials
//   引数: a（string）※ 1つ目の名前
//   引数: b（string）※ 2つ目の名前
//   戻り値: string
//     それぞれの先頭1文字を a、b の順につないだ文字列
//   条件:
//     - 名前の前後の空白を除く
//     - 先頭の英字は大文字にする。日本語はそのまま
//     - 空の文字列になった名前ごとに "?" を使う
//   例: initials(" a ", "bob") → "AB"
//   例: initials(" ", "青") → "?青"
//
// 復習 問5、問7、問10、01章Q05問12、01章Q06問12

export function initials(a: any, b: any): any {
  return a.charAt(0) + b.charat(0);
}
