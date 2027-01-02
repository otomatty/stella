// 問12 空欄かどうかと、名前が変わるかを調べる
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. isBlank
//   引数: text（string）
//   戻り値: boolean
//     空の文字列か、空白だけ → true
//     空白以外の文字がある → false
//   補足: 判定式の結果は return の1行で返せる
//   例: isBlank("   ") → true
//   例: isBlank(" a ") → false
//
// 2. canRename
//   引数: oldName（string）※ 今の名前
//   引数: newName（string）※ 新しい名前
//   戻り値: boolean
//     新しい名前が空か空白だけ → false
//     名前が同じ → false
//     それ以外 → true
//   条件:
//     - 新しい名前が空か空白だけかを isBlank で調べる
//     - 名前を比べるときは前後の空白と英字の大文字・小文字の違いを無視する
//   例: canRename("Ada", " Bob ") → true
//   例: canRename(" Ada ", "ADA") → false
//
// 復習 問7、問10、問11、01章Q05問9

export function isBlank() {}
