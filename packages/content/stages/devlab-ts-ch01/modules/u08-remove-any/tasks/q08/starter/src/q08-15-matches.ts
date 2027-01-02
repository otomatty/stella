// 問15 検索語と文字列が一致するか調べる
// 引数と戻り値の any を具体的な型に直し、処理の誤りも直す。
// function で宣言する。
//
// matches
//   引数: text（string）※ 検索される文字列
//   引数: word（string）※ 検索語
//   引数: exact（boolean）※ 完全一致で探すかどうか
//   戻り値: boolean
//     word が空の文字列 → false
//     word が空でなく exact が true で、全体が同じ → true
//     word が空でなく exact が false で、text に word が含まれる → true
//     それ以外 → false
//   条件: text と word の前後の空白、英字の大文字と小文字の違いは無視する
//   例: matches(" Code Lab ", " LAB ", false) → true
//   例: matches("abc", " ", false) → false
//
// 復習 問7、問10、問11、01章Q05問5、01章Q06問12

export function matches(text: any, word: any, exact: any): any {
  return text.includes(word.trim);
}
