// 問15 複数の検索条件を組み合わせる
// 2つの文字列は前後の空白と英字の大小を無視します。検索語が空なら false。
// 真偽値 exact が true なら完全一致、それ以外は部分一致を判定します。
// 例 matches(" Code Lab "," LAB ",false) → true
// any を具体的な型に直し、処理の誤りも修正してください。
// 関数は function で宣言し、引数と戻り値に型注釈を付けてください。
//
// 復習 問7、問10、問11、01章Q05問5、01章Q06問12

export function matches(text: any, word: any, exact: any): any {
  return text.includes(word.trim);
}
